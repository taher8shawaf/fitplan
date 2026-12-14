"""Notifications: new followers and likes, read from the follows and likes themselves."""

from datetime import UTC, datetime, timedelta

from sqlmodel import select

from app.models import Follow, User, WorkoutLike

PW = "strongpass1"


def sign_up(client, name, email):
    token = client.post("/api/auth/register", json={"email": email, "name": name, "password": PW}).json()
    return {"Authorization": f"Bearer {token['access_token']}"}


def username(client, headers):
    return client.get("/api/auth/me", headers=headers).json()["username"]


def log_workout(client, headers):
    client.post("/api/workouts/plan", json={"weekdays": [0, 2, 4]}, headers=headers)
    day = client.get("/api/workouts/plan", headers=headers).json()["days"][0]
    body = {"day": "2026-12-10", "plan_day_id": day["id"],
            "sets": [{"exercise_key": "squat", "set_number": 1, "weight_kg": 60, "reps": 8}]}  # fmt: skip
    return client.post("/api/workouts/logs", json=body, headers=headers).json()["id"]


def test_a_new_follower_shows_up_unread_until_the_list_is_opened(client):
    sara, omar = sign_up(client, "Sara", "sara@example.com"), sign_up(client, "Omar", "omar@example.com")
    assert client.get("/api/notifications", headers=sara).json() == {"unread": 0, "items": []}
    client.post(f"/api/users/{username(client, sara)}/follow", headers=omar)

    res = client.get("/api/notifications", headers=sara).json()
    assert res["unread"] == 1
    item = res["items"][0]
    assert item["type"] == "follow" and item["unread"] is True
    assert item["user"]["name"] == "Omar" and item["user"]["is_following"] is False  # so the app offers "Follow back"

    assert client.post("/api/notifications/seen", headers=sara).status_code == 204
    res = client.get("/api/notifications", headers=sara).json()
    assert res["unread"] == 0 and res["items"][0]["unread"] is False


def test_likes_on_my_workouts_are_notifications_but_my_own_like_is_not(client):
    sara, omar = sign_up(client, "Sara", "sara@example.com"), sign_up(client, "Omar", "omar@example.com")
    log_id = log_workout(client, sara)
    client.post(f"/api/workouts/logs/{log_id}/like", headers=sara)
    client.post(f"/api/workouts/logs/{log_id}/like", headers=omar)
    items = client.get("/api/notifications", headers=sara).json()["items"]
    assert [(n["type"], n["user"]["name"], n["workout_day"]) for n in items] == [("like", "Omar", "2026-12-10")]


def test_an_unfollow_or_unlike_takes_its_notification_away(client):
    sara, omar = sign_up(client, "Sara", "sara@example.com"), sign_up(client, "Omar", "omar@example.com")
    log_id = log_workout(client, sara)
    client.post(f"/api/users/{username(client, sara)}/follow", headers=omar)
    client.post(f"/api/workouts/logs/{log_id}/like", headers=omar)
    assert client.get("/api/notifications", headers=sara).json()["unread"] == 2
    client.delete(f"/api/users/{username(client, sara)}/follow", headers=omar)
    client.delete(f"/api/workouts/logs/{log_id}/like", headers=omar)
    assert client.get("/api/notifications", headers=sara).json() == {"unread": 0, "items": []}


def test_newest_first_and_only_the_last_30_days(client, session):
    sara = sign_up(client, "Sara", "sara@example.com")
    others = [sign_up(client, name, f"{name.lower()}@example.com") for name in ["Omar", "Lina", "Rami"]]
    for headers in others:
        client.post(f"/api/users/{username(client, sara)}/follow", headers=headers)
    sara_id = session.exec(select(User.id).where(User.email == "sara@example.com")).one()
    names = {u.id: u.name for u in session.exec(select(User)).all()}
    now = datetime.now(UTC)
    ages = {"Omar": timedelta(days=40), "Lina": timedelta(days=2), "Rami": timedelta(hours=1)}
    for f in session.exec(select(Follow).where(Follow.followee_id == sara_id)).all():
        f.created_at = now - ages[names[f.follower_id]]
        session.add(f)
    session.commit()
    items = client.get("/api/notifications", headers=sara).json()["items"]
    assert [n["user"]["name"] for n in items] == ["Rami", "Lina"]


def test_only_newer_than_the_last_visit_count_as_unread(client, session):
    sara, omar = sign_up(client, "Sara", "sara@example.com"), sign_up(client, "Omar", "omar@example.com")
    client.post(f"/api/users/{username(client, sara)}/follow", headers=omar)
    client.post("/api/notifications/seen", headers=sara)
    log_id = log_workout(client, sara)
    client.post(f"/api/workouts/logs/{log_id}/like", headers=omar)
    like = session.exec(select(WorkoutLike)).one()
    like.created_at = datetime.now(UTC) + timedelta(seconds=1)  # clearly after the visit
    session.add(like)
    session.commit()
    res = client.get("/api/notifications", headers=sara).json()
    assert res["unread"] == 1
    assert [(n["type"], n["unread"]) for n in res["items"]] == [("like", True), ("follow", False)]


def test_notifications_need_a_login(client):
    assert client.get("/api/notifications").status_code == 401
    assert client.post("/api/notifications/seen").status_code == 401
