import logging
import random
import time

from fastapi import APIRouter, HTTPException, Request, status
from sqlalchemy.exc import IntegrityError
from sqlmodel import select

from app.deps import CurrentUser, SessionDep
from app.models import User
from app.schemas import ChangePasswordIn, ForgotIn, LoginIn, PasswordIn, RegisterIn, ResetIn, TokenOut, UserOut
from app.security import create_access_token, hash_password, verify_password
from app.services import mailer
from app.services import ratelimit as rl
from app.services.account import check_reset_code, clear_reset, delete_account, start_reset
from app.services.social import normalize_username, set_username, unique_username, username_taken, valid_username

router = APIRouter(prefix="/api/auth", tags=["auth"])
log = logging.getLogger("fitplan.auth")


def token_for(user: User) -> str:
    return create_access_token(user.id, user.token_version)


def sign_out_everywhere(user: User) -> None:
    """Every login token made before now stops working (see deps.get_current_user)."""
    user.token_version += 1


def confirm_password(session, user: User, password: str) -> None:
    """For sensitive changes: the password again, with a limit on wrong guesses (a phone left unlocked)."""
    key = (rl.PASSWORD_CHECK, str(user.id))
    rl.check(session, key)
    if not verify_password(password, user.hashed_password):
        rl.record(session, key)
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Wrong password")
    rl.clear(session, *key)


@router.post("/register", response_model=TokenOut, status_code=status.HTTP_201_CREATED)
def register(data: RegisterIn, request: Request, session: SessionDep):
    # Counted whether it works or not: it stops one machine making thousands of accounts.
    ip = (rl.REGISTER_IP, rl.client_ip(request))
    rl.check(session, ip)
    rl.record(session, ip)
    email = data.email.lower()
    if session.exec(select(User).where(User.email == email)).first():
        raise HTTPException(status.HTTP_409_CONFLICT, "Email already registered")
    if data.username:
        username = normalize_username(data.username)
        if not valid_username(username):
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Username: 3-20 letters, numbers, _ or .")
        if username_taken(session, username):
            raise HTTPException(status.HTTP_409_CONFLICT, "Username already taken")
    else:
        username = unique_username(session, email.split("@")[0])
    user = User(email=email, name=data.name.strip(), hashed_password=hash_password(data.password))
    set_username(user, username)
    session.add(user)
    try:
        session.commit()
    except IntegrityError:  # two sign-ups with the same email or username in the same second
        session.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, "Email or username already taken") from None
    session.refresh(user)
    return TokenOut(access_token=token_for(user))


@router.post("/login", response_model=TokenOut)
def login(data: LoginIn, request: Request, session: SessionDep):
    email = data.email.lower()
    account, ip = (rl.LOGIN_ACCOUNT, email), (rl.LOGIN_IP, rl.client_ip(request))
    rl.check(session, account, ip)
    user = session.exec(select(User).where(User.email == email)).first()
    # Same error, and the same bcrypt work, for an unknown email and a wrong password,
    # so neither the message nor the timing tells an attacker which emails have accounts.
    if not verify_password(data.password, user.hashed_password if user else None):
        rl.record(session, account, ip)
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid email or password")
    rl.clear(session, *account)
    return TokenOut(access_token=token_for(user))


@router.get("/me", response_model=UserOut)
def me(user: CurrentUser):
    return UserOut(
        id=user.id,
        email=user.email,
        name=user.name,
        username=user.username,
        is_private=user.is_private,
    )


SENT = {"detail": "If that email has an account, a code is on its way."}


@router.post("/forgot", status_code=status.HTTP_202_ACCEPTED)
def forgot_password(data: ForgotIn, request: Request, session: SessionDep):
    """Email a 6-digit code to reset the password. The answer is the same whether or not the email has an
    account, so this can't be used to find out who uses FitPlan."""
    if not mailer.email_configured():
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Password reset by email isn't set up yet")
    email = data.email.lower()
    account, ip = (rl.FORGOT_ACCOUNT, email), (rl.FORGOT_IP, rl.client_ip(request))
    rl.check(session, account, ip)
    rl.record(session, account, ip)  # every request counts: each one sends an email
    user = session.exec(select(User).where(User.email == email)).first()
    if user is None:
        time.sleep(random.uniform(0.8, 1.6))  # about as long as sending an email takes
        return SENT
    code = start_reset(user)
    session.add(user)
    session.commit()
    try:
        mailer.send_reset_code(user.email, user.name, code, data.lang)
    except Exception:  # the owner sees "sent" either way; the reason goes to the server log for us to fix
        log.exception("Could not send the password reset email")
    return SENT


@router.post("/reset", response_model=TokenOut)
def reset_password(data: ResetIn, request: Request, session: SessionDep):
    """Set a new password with the emailed code. Every other device is signed out."""
    email = data.email.lower()
    account, ip = (rl.RESET_ACCOUNT, email), (rl.RESET_IP, rl.client_ip(request))
    rl.check(session, account, ip)
    user = session.exec(select(User).where(User.email == email)).first()
    if not check_reset_code(user, data.code) or user is None:
        if user is not None:
            session.add(user)  # keeps the used-up try
            session.commit()
        rl.record(session, account, ip)
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong or expired code")
    rl.clear(session, *account)
    rl.clear(session, rl.LOGIN_ACCOUNT, email)  # a locked-out owner can sign in again right away
    user.hashed_password = hash_password(data.new_password)
    clear_reset(user)
    sign_out_everywhere(user)
    session.add(user)
    session.commit()
    return TokenOut(access_token=token_for(user))


@router.post("/password", response_model=TokenOut)
def change_password(data: ChangePasswordIn, user: CurrentUser, session: SessionDep):
    """New password. Every other device is signed out; this one gets a fresh token."""
    confirm_password(session, user, data.current_password)
    if verify_password(data.new_password, user.hashed_password):
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "New password is the same as the old one")
    user.hashed_password = hash_password(data.new_password)
    sign_out_everywhere(user)
    session.add(user)
    session.commit()
    return TokenOut(access_token=token_for(user))


@router.post("/logout-all", response_model=TokenOut)
def logout_all(user: CurrentUser, session: SessionDep):
    """Sign out every other device (a lost phone, a shared computer). This one stays signed in."""
    sign_out_everywhere(user)
    session.add(user)
    session.commit()
    return TokenOut(access_token=token_for(user))


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_me(data: PasswordIn, user: CurrentUser, session: SessionDep):
    """Delete the account and everything in it, for good. Asks for the password first."""
    confirm_password(session, user, data.password)
    delete_account(session, user)
