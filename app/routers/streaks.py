"""Gym streaks: your own, one with each friend, and nudges to keep them alive.

Friends are people you follow who follow you back. Private accounts keep their
workouts hidden, so they have no friend streaks.
"""

from datetime import date, timedelta

from fastapi import APIRouter, HTTPException, Query, status
from pydantic import BaseModel
from sqlmodel import col, select

from app.deps import CurrentUser, SessionDep
from app.models import Follow, Nudge, User, WorkoutLog
from app.services import streaks
from app.services.social import normalize_username

router = APIRouter(tags=["streaks"])
LOOKBACK_DAYS = 400


class NudgeIn(BaseModel):
    today: date


def _friends(session, user) -> list[User]:
    following = set(session.exec(select(Follow.followee_id).where(Follow.follower_id == user.id)).all())
    followers = set(session.exec(select(Follow.follower_id).where(Follow.followee_id == user.id)).all())
    ids = following & followers
    if not ids:
        return []
    return list(session.exec(select(User).where(col(User.id).in_(ids), User.is_private == False)))  # noqa: E712


def _workout_days(session, user_ids: list[int], today: date) -> dict[int, set[date]]:
    rows = session.exec(
        select(WorkoutLog.user_id, WorkoutLog.day).where(
            col(WorkoutLog.user_id).in_(user_ids), WorkoutLog.day >= today - timedelta(days=LOOKBACK_DAYS)
        )
    ).all()
    days: dict[int, set[date]] = {uid: set() for uid in user_ids}
    for uid, d in rows:
        days[uid].add(d)
    return days


def _user_brief(u: User) -> dict:
    return {"username": u.username, "name": u.name}


@router.get("/api/streaks")
def get_streaks(user: CurrentUser, session: SessionDep, today: date = Query(...)):
    friends = _friends(session, user)
    days = _workout_days(session, [user.id, *[f.id for f in friends]], today)
    mine = streaks.current_run(days[user.id], today)

    nudged_by_me = set(session.exec(select(Nudge.to_id).where(Nudge.from_id == user.id, Nudge.day == today)).all())
    rows = []
    for f in friends:
        theirs = streaks.current_run(days[f.id], today)
        rows.append(
            {
                **_user_brief(f),
                "days": streaks.friend_streak(mine, theirs, today),
                "friend_trained_today": bool(theirs and theirs.trained_today(today)),
                "friend_at_risk": bool(theirs and theirs.at_risk(today)),
                "nudged_today": f.id in nudged_by_me,
            }
        )
    rows.sort(key=lambda r: (-r["days"], r["name"]))

    received = session.exec(
        select(Nudge, User)
        .join(User, User.id == Nudge.from_id)
        .where(Nudge.to_id == user.id, Nudge.day == today, Nudge.seen == False)  # noqa: E712
    ).all()
    return {
        "me": {
            "days": mine.days(today) if mine else 0,
            "trained_today": bool(mine and mine.trained_today(today)),
            "at_risk": bool(mine and mine.at_risk(today)),
            "best": streaks.best_run_days(days[user.id]),
            "max_rest_days": streaks.MAX_REST_DAYS,
            # the last day you can train and keep the streak (the next workout resets it)
            "deadline": mine.last + timedelta(days=streaks.MAX_REST_DAYS + 1) if mine else None,
            # the last 14 days, oldest first, for the little calendar
            "recent": [
                {"day": d, "trained": d in days[user.id]}
                for d in (today - timedelta(days=i) for i in range(13, -1, -1))
            ],
        },
        "friends": rows,
        "nudges": [_user_brief(u) for _, u in received],
    }


@router.post("/api/streaks/{username}/nudge", status_code=status.HTTP_204_NO_CONTENT)
def nudge(username: str, data: NudgeIn, user: CurrentUser, session: SessionDep):
    friend = next((f for f in _friends(session, user) if f.username == normalize_username(username)), None)
    if not friend:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not a friend")
    if session.get(Nudge, (user.id, friend.id, data.today)):
        raise HTTPException(status.HTTP_409_CONFLICT, "Already nudged today")
    session.add(Nudge(from_id=user.id, to_id=friend.id, day=data.today))
    session.commit()


@router.post("/api/streaks/nudges/seen", status_code=status.HTTP_204_NO_CONTENT)
def nudges_seen(data: NudgeIn, user: CurrentUser, session: SessionDep):
    for n in session.exec(select(Nudge).where(Nudge.to_id == user.id, Nudge.day == data.today)):
        n.seen = True
        session.add(n)
    session.commit()
