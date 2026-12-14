"""Slow down password guessing: count failed tries per account and per IP address.

Vercel runs many short-lived copies of the app, so a counter in memory would reset all the time.
The tries are kept in the database (table authattempt) for a day instead.

Example: 5 wrong passwords for sara@example.com in 15 minutes, and the 6th try gets
"429 Too many tries" for the rest of those 15 minutes, even with the right password.
At bcrypt speed and these limits, guessing even a weak 8-character password would take years.
"""

import hashlib
import os
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta

from fastapi import HTTPException, Request, status
from sqlmodel import Session, col, delete, func, select

from app.config import settings
from app.models import AuthAttempt


@dataclass(frozen=True)
class Limit:
    name: str  # what is limited, e.g. "login-email"
    max_tries: int
    window: timedelta


LOGIN_ACCOUNT = Limit("login-email", 5, timedelta(minutes=15))
LOGIN_IP = Limit("login-ip", 20, timedelta(minutes=15))
FORGOT_ACCOUNT = Limit("forgot-email", 3, timedelta(hours=1))  # emails with a code, so nobody floods an inbox
FORGOT_IP = Limit("forgot-ip", 10, timedelta(hours=1))
RESET_ACCOUNT = Limit("reset-email", 5, timedelta(hours=1))  # wrong codes
RESET_IP = Limit("reset-ip", 10, timedelta(hours=1))
REGISTER_IP = Limit("register-ip", 10, timedelta(hours=1))
PASSWORD_CHECK = Limit("password-user", 5, timedelta(minutes=15))  # retyping the password in Settings

KEEP_FOR = timedelta(days=1)


def client_ip(request: Request) -> str:
    """The visitor's address. On Vercel the platform sets x-forwarded-for itself, so it can't be faked;
    elsewhere it could be, so it's only trusted on Vercel."""
    if os.getenv("VERCEL"):
        forwarded = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
        if forwarded:
            return forwarded
    return request.client.host if request.client else "unknown"


def _key(limit: Limit, value: str) -> str:
    # Hashed with the app secret: the table never holds an email or an IP address.
    raw = f"{settings.secret_key}|{limit.name}|{value.strip().lower()}"
    return hashlib.sha256(raw.encode()).hexdigest()


def _now() -> datetime:
    return datetime.now(UTC)


def check(session: Session, *checks: tuple[Limit, str]) -> None:
    """Raise 429 if any of these (limit, value) pairs has used up its tries."""
    now = _now()
    for limit, value in checks:
        since = now - limit.window
        used = session.exec(
            select(func.count())
            .select_from(AuthAttempt)
            .where(AuthAttempt.key == _key(limit, value), col(AuthAttempt.at) > since)
        ).one()
        if used >= limit.max_tries:
            oldest = session.exec(
                select(func.min(AuthAttempt.at)).where(
                    AuthAttempt.key == _key(limit, value), col(AuthAttempt.at) > since
                )
            ).one()
            if oldest is not None and oldest.tzinfo is None:  # SQLite hands it back without a zone
                oldest = oldest.replace(tzinfo=UTC)
            wait = max(60, int((oldest + limit.window - now).total_seconds()) + 1) if oldest else 60
            raise HTTPException(
                status.HTTP_429_TOO_MANY_REQUESTS,
                "Too many tries. Wait a few minutes and try again.",
                headers={"Retry-After": str(wait)},
            )


def record(session: Session, *checks: tuple[Limit, str]) -> None:
    """Count one try against each pair, and drop tries older than a day."""
    now = _now()
    for limit, value in checks:
        session.add(AuthAttempt(key=_key(limit, value), at=now))
    session.exec(delete(AuthAttempt).where(col(AuthAttempt.at) < now - KEEP_FOR))
    session.commit()


def clear(session: Session, limit: Limit, value: str) -> None:
    """After a success: the account's failed tries no longer count (the IP's still do)."""
    session.exec(delete(AuthAttempt).where(AuthAttempt.key == _key(limit, value)))
    session.commit()
