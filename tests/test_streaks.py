"""Gym streaks with friends."""

from datetime import date, timedelta

from app.services import streaks
from tests.conftest import make_user

TODAY = date(2026, 11, 25)  # Wednesday


def days_ago(*ns: int) -> set[date]:
    return {TODAY - timedelta(days=n) for n in ns}


# ---------------------------------------------------------------- rules
def test_mon_wed_fri_keeps_a_streak():
    # three workouts a week for three weeks, the last one today
    run = streaks.current_run(days_ago(0, 2, 5, 7, 9, 12, 14, 16), TODAY)
    assert run and run.start == TODAY - timedelta(days=16) and run.days(TODAY) == 17


def test_three_rest_days_break_it():
    run = streaks.current_run(days_ago(0, 4, 6), TODAY)  # gap of 3 rest days between 4 and 0 days ago
    assert run.start == TODAY


def test_streak_dies_after_three_days_off():
    assert streaks.current_run(days_ago(3), TODAY).at_risk(TODAY)  # today is the last chance
    assert streaks.current_run(days_ago(4), TODAY) is None
    assert streaks.current_run(set(), TODAY) is None


def test_future_days_are_ignored():
    assert streaks.current_run({TODAY + timedelta(days=1)}, TODAY) is None


def test_best_run():
    assert streaks.best_run_days(days_ago(30, 28, 26, 10, 8)) == 5  # 30..26 days ago
    assert streaks.best_run_days(set()) == 0


def test_friend_streak_counts_the_time_both_were_on_a_streak():
    mine = streaks.current_run(days_ago(0, 2, 4, 6, 8, 10), TODAY)
    theirs = streaks.current_run(days_ago(1, 3, 5), TODAY)
    assert streaks.friend_streak(mine, theirs, TODAY) == 6  # from 5 days ago to today
    assert streaks.friend_streak(mine, None, TODAY) == 0


# ---------------------------------------------------------------- API
def follow(client, who, username):
    assert client.post(f"/api/users/{username}/follow", headers=who).status_code == 204


def log_workout(client, who, day):
    body = {"day": str(day), "sets": [{"exercise_key": "squat", "set_number": 1, "weight_kg": 60, "reps": 5}]}
    assert client.post("/api/workouts/logs", json=body, headers=who).status_code == 201


def username(client, who):
    return client.get("/api/auth/me", headers=who).json()["username"]


def get(client, who):
    return client.get(f"/api/streaks?today={TODAY}", headers=who).json()


def test_streaks_need_mutual_follows(client, auth, other_auth):
    for who in (auth, other_auth):
        for n in (0, 2, 4):
            log_workout(client, who, TODAY - timedelta(days=n))
    sara, omar = username(client, auth), username(client, other_auth)

    follow(client, auth, omar)
    assert get(client, auth)["friends"] == []  # Omar doesn't follow back yet

    follow(client, other_auth, sara)
    me = get(client, auth)
    assert me["me"]["days"] == 5 and me["me"]["trained_today"] is True
    friend = me["friends"][0]
    assert friend["username"] == omar and friend["days"] == 5 and friend["friend_trained_today"] is True


def test_private_accounts_have_no_friend_streaks(client, auth, other_auth):
    sara, omar = username(client, auth), username(client, other_auth)
    follow(client, auth, omar)
    follow(client, other_auth, sara)
    client.patch("/api/me/social", json={"is_private": True}, headers=other_auth)
    assert get(client, auth)["friends"] == []


def test_at_risk_and_nudges(client, auth, other_auth):
    sara, omar = username(client, auth), username(client, other_auth)
    follow(client, auth, omar)
    follow(client, other_auth, sara)
    log_workout(client, auth, TODAY)
    log_workout(client, other_auth, TODAY - timedelta(days=3))

    friend = get(client, auth)["friends"][0]
    assert friend["friend_at_risk"] is True and friend["friend_trained_today"] is False

    nudge = {"today": str(TODAY)}
    assert client.post(f"/api/streaks/{omar}/nudge", json=nudge, headers=auth).status_code == 204
    assert client.post(f"/api/streaks/{omar}/nudge", json=nudge, headers=auth).status_code == 409
    assert get(client, auth)["friends"][0]["nudged_today"] is True

    received = get(client, other_auth)
    assert received["nudges"] == [{"username": sara, "name": "Sara"}]
    assert received["me"]["at_risk"] is True
    assert client.post("/api/streaks/nudges/seen", json=nudge, headers=other_auth).status_code == 204
    assert get(client, other_auth)["nudges"] == []


def test_cannot_nudge_strangers(client, auth, other_auth):
    omar = username(client, other_auth)
    assert client.post(f"/api/streaks/{omar}/nudge", json={"today": str(TODAY)}, headers=auth).status_code == 404


def test_friends_sorted_by_streak(client, auth):
    sara = username(client, auth)
    log_workout(client, auth, TODAY)
    for i, (email, gaps) in enumerate([("a@example.com", (0,)), ("b@example.com", (0, 2, 4, 6))]):
        who = make_user(client, email=email, name=f"Friend {i}")
        follow(client, auth, username(client, who))
        follow(client, who, sara)
        for n in gaps:
            log_workout(client, who, TODAY - timedelta(days=n))
    for n in (2, 4, 6):
        log_workout(client, auth, TODAY - timedelta(days=n))
    assert [f["days"] for f in get(client, auth)["friends"]] == [7, 1]


def test_deadline_and_recent_days(client, auth):
    for n in (0, 2):
        log_workout(client, auth, TODAY - timedelta(days=n))
    me = get(client, auth)["me"]
    assert me["deadline"] == str(TODAY + timedelta(days=3))
    assert len(me["recent"]) == 14 and me["recent"][-1] == {"day": str(TODAY), "trained": True}
    assert [r["trained"] for r in me["recent"][-3:]] == [True, False, True]
