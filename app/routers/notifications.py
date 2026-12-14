"""Notifications: who started following you and who liked your workouts.

There's no table of notifications: they're read straight from the follows and likes, so they can never
fall out of step (an unfollow or an unlike simply makes its notification disappear). The user's
notifications_seen_at marks which ones are new.

Example: Omar follows Sara at 10:00. Sara's bell shows 1 until she opens the list, which sets her
notifications_seen_at to now.
"""

from datetime import UTC, datetime, timedelta
from typing import Literal

from fastapi import APIRouter, status
from pydantic import BaseModel
from sqlmodel import select

from app.deps import CurrentUser, SessionDep
from app.models import Follow, User, WorkoutLike, WorkoutLog
from app.routers.social import public_user
from app.schemas import PublicUser

router = APIRouter(prefix="/api/notifications", tags=["notifications"])

KEEP_DAYS = 30
MAX_ITEMS = 40


class Notification(BaseModel):
    type: Literal["follow", "like"]
    user: PublicUser
    at: datetime
    unread: bool
    workout_day: str | None = None  # for a like: the day of the workout that was liked


class NotificationsOut(BaseModel):
    unread: int
    items: list[Notification]


def _aware(moment: datetime) -> datetime:
    return moment if moment.tzinfo else moment.replace(tzinfo=UTC)  # SQLite hands times back without a zone


@router.get("", response_model=NotificationsOut)
def list_notifications(user: CurrentUser, session: SessionDep):
    since = datetime.now(UTC) - timedelta(days=KEEP_DAYS)
    follows = session.exec(
        select(Follow, User).join(User, User.id == Follow.follower_id).where(Follow.followee_id == user.id)
    ).all()
    likes = session.exec(
        select(WorkoutLike, User, WorkoutLog)
        .join(WorkoutLog, WorkoutLog.id == WorkoutLike.workout_log_id)
        .join(User, User.id == WorkoutLike.user_id)
        .where(WorkoutLog.user_id == user.id, WorkoutLike.user_id != user.id)
    ).all()
    raw = [("follow", who, _aware(f.created_at), None) for f, who in follows]
    raw += [("like", who, _aware(like.created_at), log.day.isoformat()) for like, who, log in likes]
    raw = sorted((r for r in raw if r[2] >= since), key=lambda r: r[2], reverse=True)[:MAX_ITEMS]

    seen = _aware(user.notifications_seen_at) if user.notifications_seen_at else None
    briefs: dict[int, PublicUser] = {}
    items = []
    for kind, who, at, day in raw:
        if who.id not in briefs:
            briefs[who.id] = public_user(session, user, who)
        items.append(
            Notification(type=kind, user=briefs[who.id], at=at, unread=seen is None or at > seen, workout_day=day)
        )
    return NotificationsOut(unread=sum(n.unread for n in items), items=items)


@router.post("/seen", status_code=status.HTTP_204_NO_CONTENT)
def mark_seen(user: CurrentUser, session: SessionDep):
    user.notifications_seen_at = datetime.now(UTC)
    session.add(user)
    session.commit()
