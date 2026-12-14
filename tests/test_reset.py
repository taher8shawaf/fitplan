"""Forgot password: a 6-digit code by email, then a new password."""

from datetime import UTC, datetime, timedelta

import pytest
from sqlmodel import select

from app.models import User
from app.routers import auth
from app.services import account, mailer

EMAIL, PASSWORD, NEW = "lina@example.com", "strongpass1", "Fresh-pass-42"


@pytest.fixture
def outbox(monkeypatch):
    """Catches the emails instead of sending them through Gmail, and skips the timing pause."""
    sent = []
    monkeypatch.setattr(mailer, "email_configured", lambda: True)
    monkeypatch.setattr(mailer, "send_reset_code", lambda to, name, code, lang: sent.append(
        {"to": to, "name": name, "code": code, "lang": lang}))  # fmt: skip
    monkeypatch.setattr(auth.time, "sleep", lambda s: None)
    return sent


def register(client, email=EMAIL):
    res = client.post("/api/auth/register", json={"email": email, "name": "Lina", "password": PASSWORD})
    assert res.status_code == 201
    return res.json()


def forgot(client, email=EMAIL, lang="ar"):
    return client.post("/api/auth/forgot", json={"email": email, "lang": lang})


def reset(client, code, email=EMAIL, password=NEW):
    return client.post("/api/auth/reset", json={"email": email, "code": code, "new_password": password})


def login(client, password):
    return client.post("/api/auth/login", json={"email": EMAIL, "password": password})


def test_the_code_comes_by_email_and_sets_a_new_password(client, outbox):
    register(client)
    res = forgot(client, email="LINA@example.com", lang="en")
    assert res.status_code == 202
    assert len(outbox) == 1
    mail = outbox[0]
    assert mail["to"] == EMAIL and mail["name"] == "Lina" and mail["lang"] == "en"
    assert len(mail["code"]) == 6 and mail["code"].isdigit()
    done = reset(client, mail["code"][:3] + " " + mail["code"][3:])  # pasted with a space
    assert done.status_code == 200 and done.json()["access_token"]
    assert login(client, NEW).status_code == 200
    assert login(client, PASSWORD).status_code == 401
    assert reset(client, mail["code"]).status_code == 401  # a code works once


def test_arabic_digits_from_the_phone_keyboard_work(client, outbox):
    register(client)
    forgot(client)
    arabic = "".join("٠١٢٣٤٥٦٧٨٩"[int(d)] for d in outbox[0]["code"])
    assert reset(client, arabic).status_code == 200


def test_an_unknown_email_gets_the_same_answer_and_no_email(client, outbox):
    register(client)
    known, unknown = forgot(client), forgot(client, email="nobody@example.com")
    assert known.status_code == unknown.status_code == 202
    assert known.json() == unknown.json()
    assert [m["to"] for m in outbox] == [EMAIL]


def test_only_a_hash_of_the_code_is_stored(client, outbox, session):
    register(client)
    forgot(client)
    user = session.exec(select(User)).one()
    assert user.reset_code_hash and outbox[0]["code"] not in user.reset_code_hash


def test_a_new_request_replaces_the_old_code(client, outbox):
    register(client)
    forgot(client)
    forgot(client)
    first, second = outbox[0]["code"], outbox[1]["code"]
    if first != second:  # one in a million they match
        assert reset(client, first).status_code == 401
    assert reset(client, second).status_code == 200


def test_the_code_expires_after_15_minutes(client, outbox, session):
    register(client)
    forgot(client)
    user = session.exec(select(User)).one()
    user.reset_expires_at = datetime.now(UTC) - timedelta(seconds=1)
    session.add(user)
    session.commit()
    assert reset(client, outbox[0]["code"]).status_code == 401


def test_five_wrong_codes_use_the_code_up(client, outbox):
    register(client)
    forgot(client)
    right = outbox[0]["code"]
    wrong = f"{(int(right) + 1) % 1_000_000:06d}"
    for _ in range(account.RESET_MAX_TRIES):
        assert reset(client, wrong).status_code == 401
    # even the right code no longer works (and the account's tries are used up for the hour too)
    assert reset(client, right).status_code in (401, 429)


def test_wrong_codes_for_an_unknown_email_look_the_same(client, outbox):
    register(client)
    forgot(client)
    a, b = reset(client, "000000"), reset(client, "000000", email="nobody@example.com")
    assert a.status_code == b.status_code == 401 and a.json() == b.json()


def test_the_new_password_must_be_strong(client, outbox):
    register(client)
    forgot(client)
    assert reset(client, outbox[0]["code"], password="12345678").status_code == 422


def test_a_reset_signs_out_other_devices(client, outbox):
    old = register(client)["access_token"]
    forgot(client)
    reset(client, outbox[0]["code"])
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {old}"}).status_code == 401


def test_a_reset_unlocks_a_locked_login(client, outbox):
    register(client)
    for _ in range(5):
        login(client, "wrong-guess-1")
    assert login(client, PASSWORD).status_code == 429
    forgot(client)
    reset(client, outbox[0]["code"])
    assert login(client, NEW).status_code == 200


def test_nobody_can_flood_an_inbox(client, outbox):
    register(client)
    for _ in range(3):
        assert forgot(client).status_code == 202
    assert forgot(client).status_code == 429
    assert len(outbox) == 3


def test_a_failed_send_still_answers_the_same(client, outbox, monkeypatch):
    register(client)

    def broken(*args):
        raise OSError("Gmail said no")

    monkeypatch.setattr(mailer, "send_reset_code", broken)
    assert forgot(client).status_code == 202


def test_without_email_settings_the_reset_says_so(client, monkeypatch):
    monkeypatch.setattr(mailer, "email_configured", lambda: False)
    register(client)
    assert forgot(client).status_code == 503


def test_the_old_recovery_code_endpoints_are_gone(client):
    assert client.post("/api/auth/recover", json={}).status_code in (404, 405)
    assert "recovery_code" not in register(client)


def test_the_email_reads_well_in_both_languages(monkeypatch):
    sent = []
    monkeypatch.setattr(mailer, "send", lambda to, subject, text, html: sent.append((subject, text, html)))
    mailer.send_reset_code(EMAIL, "Lina <b>", "482913", "ar")
    mailer.send_reset_code(EMAIL, "Lina", "482913", "en")
    (ar_subject, ar_text, ar_html), (en_subject, _, en_html) = sent
    assert "482913" in ar_subject and "482 913" in ar_text and 'dir="rtl"' in ar_html
    assert "Lina &lt;b&gt;" in ar_html  # names can't add HTML to the email
    assert "482913" in en_subject and 'dir="ltr"' in en_html
