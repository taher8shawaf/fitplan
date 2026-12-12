"""Security: login tokens, password rules, guessing limits, headers, and one user reaching another's data."""

import base64
import hashlib
import re
from datetime import UTC, datetime, timedelta

import jwt
import pytest
from sqlmodel import SQLModel, select, text

from app.config import settings
from app.main import STATIC_DIR, app
from app.models import (
    CoachMessage,
    CustomExercise,
    MealEntry,
    PlanDay,
    PlanExercise,
    Recipe,
    SavedMeal,
    User,
    WorkoutLog,
)
from tests.test_account import fill_everything

PASSWORD = "strongpass1"


def register(client, email="sara@example.com", password=PASSWORD):
    return client.post("/api/auth/register", json={"email": email, "name": "Sara", "password": password})


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


def login(client, email="sara@example.com", password=PASSWORD):
    return client.post("/api/auth/login", json={"email": email, "password": password})


# ---------------------------------------------------------------- tokens
def test_forged_and_broken_tokens_are_refused(client):
    uid = 1
    register(client)
    now = datetime.now(UTC)
    forged = [
        jwt.encode({"sub": str(uid), "exp": now + timedelta(hours=1)}, "guessed-secret", algorithm="HS256"),
        jwt.encode({"sub": str(uid), "exp": now - timedelta(seconds=5)}, settings.secret_key, algorithm="HS256"),
        jwt.encode({"sub": str(uid)}, settings.secret_key, algorithm="HS256"),  # no expiry
        jwt.encode({"sub": "abc", "exp": now + timedelta(hours=1)}, settings.secret_key, algorithm="HS256"),
        # "alg: none": an unsigned token must never be accepted
        base64.urlsafe_b64encode(b'{"alg":"none","typ":"JWT"}').decode().rstrip("=")
        + "."
        + base64.urlsafe_b64encode(f'{{"sub":"{uid}","exp":9999999999}}'.encode()).decode().rstrip("=")
        + ".",
        "not-a-token",
    ]
    for token in forged:
        assert client.get("/api/auth/me", headers=bearer(token)).status_code == 401, token


def test_changing_the_password_signs_out_every_other_device(client):
    phone = register(client).json()["access_token"]
    laptop = login(client).json()["access_token"]
    res = client.post(
        "/api/auth/password",
        json={"current_password": PASSWORD, "new_password": "Better-pass-77"},
        headers=bearer(laptop),
    )
    assert res.status_code == 200
    assert client.get("/api/auth/me", headers=bearer(phone)).status_code == 401
    assert client.get("/api/auth/me", headers=bearer(laptop)).status_code == 401
    assert client.get("/api/auth/me", headers=bearer(res.json()["access_token"])).status_code == 200
    assert login(client).status_code == 401
    assert login(client, password="Better-pass-77").status_code == 200


def test_change_password_needs_the_current_one_and_a_new_one(client):
    token = register(client).json()["access_token"]
    wrong = client.post(
        "/api/auth/password",
        json={"current_password": "nope-nope", "new_password": "Better-pass-77"},
        headers=bearer(token),
    )
    assert wrong.status_code == 403
    same = client.post(
        "/api/auth/password", json={"current_password": PASSWORD, "new_password": PASSWORD}, headers=bearer(token)
    )
    assert same.status_code == 422


def test_sign_out_everywhere_keeps_only_this_device(client):
    phone = register(client).json()["access_token"]
    laptop = login(client).json()["access_token"]
    res = client.post("/api/auth/logout-all", headers=bearer(laptop))
    assert res.status_code == 200
    assert client.get("/api/auth/me", headers=bearer(phone)).status_code == 401
    assert client.get("/api/auth/me", headers=bearer(res.json()["access_token"])).status_code == 200


def test_a_reset_with_the_recovery_code_signs_out_other_devices(client):
    body = register(client).json()
    res = client.post(
        "/api/auth/recover",
        json={"email": "sara@example.com", "code": body["recovery_code"], "new_password": "Better-pass-77"},
    )
    assert res.status_code == 200
    assert client.get("/api/auth/me", headers=bearer(body["access_token"])).status_code == 401


def test_tokens_from_before_versions_still_work(client, session):
    """Users signed in before this change keep their session (their token has no version: it counts as 0)."""
    register(client)
    uid = session.exec(select(User)).one().id
    old = jwt.encode(
        {"sub": str(uid), "exp": datetime.now(UTC) + timedelta(days=1)}, settings.secret_key, algorithm="HS256"
    )
    assert client.get("/api/auth/me", headers=bearer(old)).status_code == 200


# ---------------------------------------------------------------- passwords
@pytest.mark.parametrize(
    "password",
    ["12345678", "password123", "Qwertyuiop", "aaaaaaaa", "abababab", "11223344"],
)
def test_easy_passwords_are_refused(client, password):
    res = register(client, password=password)
    assert res.status_code == 422


def test_the_email_is_not_a_password(client):
    assert register(client, email="lina.fit@example.com", password="lina.fit").status_code == 422


def test_long_arabic_passwords_get_a_clear_answer_not_a_crash(client):
    # 40 Arabic letters are 80 bytes: over bcrypt's 72-byte limit, though under 128 characters
    res = register(client, password="كلمةسرطويلة" * 4)
    assert res.status_code == 422
    assert "too long" in res.text
    register(client)
    assert login(client, password="ا" * 100).status_code == 401  # a login try never crashes either


def test_a_normal_arabic_password_works(client):
    assert register(client, password="كلمة سر قوية").status_code == 201
    assert login(client, password="كلمة سر قوية").status_code == 200


# ---------------------------------------------------------------- guessing limits
def test_five_wrong_passwords_lock_the_account_for_a_while(client):
    register(client)
    register(client, email="omar@example.com")
    for _ in range(5):
        assert login(client, password="wrong-guess").status_code == 401
    res = login(client)  # even the right password waits now
    assert res.status_code == 429
    assert int(res.headers["Retry-After"]) > 0
    assert login(client, email="omar@example.com").status_code == 200  # other accounts are not affected


def test_unknown_emails_count_too(client):
    for _ in range(5):
        assert login(client, email="ghost@example.com").status_code == 401
    assert login(client, email="ghost@example.com").status_code == 429


def test_a_right_password_clears_earlier_mistakes(client):
    register(client)
    for _ in range(4):
        login(client, password="wrong-guess")
    assert login(client).status_code == 200
    for _ in range(4):
        login(client, password="wrong-guess")
    assert login(client).status_code == 200


def test_one_address_trying_many_accounts_is_stopped(client):
    for i in range(20):
        assert login(client, email=f"user{i}@example.com").status_code == 401
    assert login(client, email="someone-new@example.com").status_code == 429


def test_the_lock_ends_after_its_window(client, session):
    register(client)
    for _ in range(5):
        login(client, password="wrong-guess")
    assert login(client).status_code == 429
    session.exec(text("UPDATE authattempt SET at = :old").bindparams(old=datetime.now(UTC) - timedelta(minutes=16)))
    session.commit()
    assert login(client).status_code == 200


def test_recovery_codes_cannot_be_guessed_over_and_over(client):
    register(client)
    for _ in range(5):
        res = client.post(
            "/api/auth/recover",
            json={"email": "sara@example.com", "code": "AAAA-BBBB-CCCC", "new_password": "Better-pass-77"},
        )
        assert res.status_code == 401
    res = client.post(
        "/api/auth/recover",
        json={"email": "sara@example.com", "code": "AAAA-BBBB-CCCC", "new_password": "Better-pass-77"},
    )
    assert res.status_code == 429


def test_one_address_cannot_make_endless_accounts(client):
    for i in range(10):
        assert register(client, email=f"bot{i}@example.com").status_code == 201
    assert register(client, email="bot-more@example.com").status_code == 429


def test_settings_password_checks_are_limited(client):
    token = register(client).json()["access_token"]
    for _ in range(5):
        res = client.post("/api/auth/recovery-code", json={"password": "wrong-guess"}, headers=bearer(token))
        assert res.status_code == 403
    assert (
        client.request("DELETE", "/api/auth/me", json={"password": PASSWORD}, headers=bearer(token)).status_code == 429
    )


def test_the_attempts_table_keeps_no_email_or_address(client, session):
    register(client)
    login(client, password="wrong-guess")
    rows = session.exec(text("SELECT key FROM authattempt")).all()
    assert rows
    for (key,) in rows:
        assert "@" not in key and "testclient" not in key and len(key) == 64


# ---------------------------------------------------------------- headers
def test_pages_and_api_send_security_headers(client):
    for path in ["/", "/welcome/", "/welcome/privacy.html", "/static/app.js", "/health"]:
        res = client.get(path)
        assert res.status_code == 200, path
        csp = res.headers["content-security-policy"]
        assert "default-src 'self'" in csp and "frame-ancestors 'none'" in csp and "object-src 'none'" in csp
        assert "unsafe-eval" not in csp and "script-src 'self' 'unsafe-inline'" not in csp
        assert res.headers["x-content-type-options"] == "nosniff"
        assert res.headers["x-frame-options"] == "DENY"
    api = client.get("/api/foods", headers=bearer(register(client).json()["access_token"]))
    assert api.headers["cache-control"] == "no-store"


def test_the_inline_theme_script_is_allowed_by_its_hash(client):
    html = (STATIC_DIR / "index.html").read_text("utf-8")
    script = re.search(r"<script>(.*?)</script>", html, re.S).group(1)
    digest = base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    assert f"'sha256-{digest}'" in client.get("/").headers["content-security-policy"]


# ---------------------------------------------------------------- one user and another's data
def snapshot(session):
    """Every row of every table, except the ones the other user may change: his own follows and likes
    (the like endpoints are checked by status code instead)."""
    skip = {"follow", "workoutlike", "authattempt"}
    return {
        t.name: sorted(map(str, session.exec(select(t)).all()))
        for t in SQLModel.metadata.sorted_tables
        if t.name not in skip
    }


def test_no_endpoint_lets_one_user_read_or_change_anothers_data(client, session):
    """Fill every table for Sara (private profile), then try every endpoint with an id in its path as Omar,
    using Sara's ids. Nothing of Sara's may change, and none of her private text may come back."""
    register(client)
    omar = bearer(register(client, email="omar@example.com").json()["access_token"])
    sara, other = session.exec(select(User).order_by(User.id)).all()
    sara.is_private = True
    session.add(sara)
    session.commit()
    fill_everything(session, sara.id, other.id, follow=False)
    session.add(CoachMessage(user_id=sara.id, role="assistant", content="secret plan", day=datetime(2026, 12, 1).date(),
                             actions='[{"type": "remove_exercise", "plan_exercise_id": 1}]'))  # fmt: skip
    session.commit()

    def first_id(model):
        return session.exec(select(model.id)).first()

    ids = {
        "day_id": first_id(PlanDay),
        "exercise_id": first_id(PlanExercise),
        "log_id": first_id(WorkoutLog),
        "entry_id": first_id(MealEntry),
        "meal_id": first_id(SavedMeal),
        "recipe_id": first_id(Recipe),
        "message_id": session.exec(select(CoachMessage.id).where(CoachMessage.role == "assistant")).first(),
        "key": f"custom_{first_id(CustomExercise)}",
        "exercise_key": f"custom_{first_id(CustomExercise)}",
        "username": sara.username,
        "day": "2026-12-01",
    }
    bodies = {
        "/api/workouts/plan/days/{day_id}": {"title": "hacked"},
        "/api/workouts/plan/days/{day_id}/exercises": {"exercise_key": "squat"},
        "/api/workouts/plan/exercises/{exercise_id}": {"sets": 9},
        "/api/workouts/plan/exercises/{exercise_id}/move": {"direction": "up"},
        "/api/saved-meals/{meal_id}/log": {"day": "2026-12-02", "meal_type": "lunch"},
        "/api/streaks/{username}/nudge": {"today": "2026-12-02"},
    }
    private_text = ["Soup", "Move", "Lunch", "secret plan", "Good week", "شوربة", "تمرين"]
    before = snapshot(session)

    paths = app.openapi()["paths"]
    tried = 0
    for path, methods in paths.items():
        if "{" not in path:
            continue
        url = path
        for name, value in ids.items():
            url = url.replace("{" + name + "}", str(value))
        assert "{" not in url, f"no test id for {path}"
        for method in methods:
            res = client.request(method.upper(), url, json=bodies.get(path), headers=omar)
            tried += 1
            for word in private_text:
                assert word not in res.text, f"{method.upper()} {path} showed Sara's {word!r}"
            if path.startswith("/api/users/{username}") or path == "/api/weights/{day}":
                continue  # public profile card, following, and Omar's own weight for that day
            if path == "/api/workouts/logs/{log_id}/like" and method == "delete":
                continue  # removing a like Omar never gave changes nothing
            assert res.status_code >= 400, f"{method.upper()} {path} answered {res.status_code} for Sara's data"
    assert tried >= 20
    session.expire_all()
    assert snapshot(session) == before, "Omar changed some of Sara's data"
