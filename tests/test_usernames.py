"""Usernames are unique, also against lookalikes, so nobody can pass for someone else."""

import pytest
from sqlmodel import select

from app.models import User
from app.services.social import username_key

PW = "strongpass1"


def register(client, email, username=None):
    body = {"email": email, "name": "Someone", "password": PW}
    if username is not None:
        body["username"] = username
    return client.post("/api/auth/register", json=body)


def headers(res):
    return {"Authorization": f"Bearer {res.json()['access_token']}"}


@pytest.mark.parametrize(
    ("a", "b"),
    [("taher8", "taher8"), ("taher8", "Taher8"), ("taher8", "taher_8"), ("taher8", "t.aher8"), ("taher8", "@taher8"),
     ("tahel", "tahe1"), ("bob0", "bobo"), ("sara.fit", "sara_fit"), ("sara.fit", "sarafit")],
)  # fmt: skip
def test_a_lookalike_username_is_refused_at_sign_up(client, a, b):
    assert register(client, "first@example.com", a).status_code == 201
    res = register(client, "second@example.com", b)
    assert res.status_code == 409
    assert res.json()["detail"] == "Username already taken"


def test_different_names_are_fine(client):
    assert register(client, "first@example.com", "taher8").status_code == 201
    assert register(client, "second@example.com", "taher9").status_code == 201
    assert register(client, "third@example.com", "taher88").status_code == 201


def test_a_lookalike_is_refused_when_changing_the_username(client):
    register(client, "first@example.com", "taher8")
    friend = headers(register(client, "second@example.com", "omar"))
    res = client.patch("/api/me/social", json={"username": "Taher_8"}, headers=friend)
    assert res.status_code == 409
    assert client.get("/api/auth/me", headers=friend).json()["username"] == "omar"


def test_my_own_name_can_be_rewritten(client):
    me = headers(register(client, "first@example.com", "taher8"))
    res = client.patch("/api/me/social", json={"username": "taher_8"}, headers=me)
    assert res.status_code == 200 and res.json()["username"] == "taher_8"


def test_a_freed_name_can_be_taken_again(client):
    first = headers(register(client, "first@example.com", "taher8"))
    client.patch("/api/me/social", json={"username": "taher.new"}, headers=first)
    assert register(client, "second@example.com", "taher8").status_code == 201


def test_automatic_usernames_avoid_lookalikes_too(client, session):
    register(client, "first@example.com", "lina_fit")
    assert register(client, "linafit@example.com").status_code == 201  # would be "linafit": too close
    auto = session.exec(select(User).where(User.email == "linafit@example.com")).one()
    assert auto.username != "linafit" and username_key(auto.username) != username_key("lina_fit")


def test_every_user_gets_a_key_and_the_database_refuses_a_shared_one(client, session):
    register(client, "first@example.com", "taher8")
    register(client, "second@example.com", "omar")
    users = session.exec(select(User)).all()
    assert all(u.username_key == username_key(u.username) for u in users)
    # even if the code missed a check, the unique index in the database stops it
    omar = next(u for u in users if u.username == "omar")
    omar.username, omar.username_key = "taher_8", "taher8"
    session.add(omar)
    with pytest.raises(Exception):  # noqa: B017  (IntegrityError, worded differently by SQLite and Postgres)
        session.commit()
    session.rollback()


def test_the_same_email_twice_is_refused(client):
    assert register(client, "first@example.com").status_code == 201
    res = register(client, "FIRST@example.com")
    assert res.status_code == 409
