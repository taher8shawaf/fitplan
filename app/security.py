from datetime import UTC, datetime, timedelta

import bcrypt
import jwt

from app.config import settings

# bcrypt only reads the first 72 bytes of a password, and bcrypt 5 refuses longer ones.
# New passwords are kept under this (schemas.py); an Arabic letter takes 2 bytes.
BCRYPT_MAX_BYTES = 72


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


# Checked against when the email is unknown, so a wrong email takes as long as a wrong password
# and the timing can't tell an attacker which emails have accounts.
DUMMY_HASH = hash_password("not-a-real-password")


def verify_password(password: str, hashed: str | None) -> bool:
    raw = password.encode()
    if len(raw) > BCRYPT_MAX_BYTES:
        return False  # no stored password is this long
    return bcrypt.checkpw(raw, (hashed or DUMMY_HASH).encode()) and hashed is not None


def create_access_token(user_id: int, token_version: int = 0) -> str:
    expire = datetime.now(UTC) + timedelta(minutes=settings.access_token_minutes)
    payload = {"sub": str(user_id), "tv": token_version, "exp": expire}
    return jwt.encode(payload, settings.secret_key, algorithm=settings.jwt_algorithm)


def decode_access_token(token: str) -> tuple[int, int] | None:
    """(user id, token version), or None for a bad, forged or expired token."""
    try:
        payload = jwt.decode(
            token, settings.secret_key, algorithms=[settings.jwt_algorithm], options={"require": ["exp", "sub"]}
        )
        return int(payload["sub"]), int(payload.get("tv", 0))  # tokens from before versions count as 0
    except (jwt.PyJWTError, KeyError, ValueError, TypeError):
        return None
