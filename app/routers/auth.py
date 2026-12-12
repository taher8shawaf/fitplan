from fastapi import APIRouter, HTTPException, Request, status
from sqlmodel import select

from app.deps import CurrentUser, SessionDep
from app.models import User
from app.schemas import (
    ChangePasswordIn,
    LoginIn,
    PasswordIn,
    RecoverIn,
    RecoveryCodeOut,
    RegisterIn,
    TokenOut,
    UserOut,
)
from app.security import create_access_token, hash_password, verify_password
from app.services import ratelimit as rl
from app.services.account import check_recovery_code, delete_account, set_recovery_code
from app.services.social import normalize_username, unique_username, valid_username

router = APIRouter(prefix="/api/auth", tags=["auth"])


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
        if session.exec(select(User).where(User.username == username)).first():
            raise HTTPException(status.HTTP_409_CONFLICT, "Username already taken")
    else:
        username = unique_username(session, email.split("@")[0])
    user = User(email=email, name=data.name.strip(), hashed_password=hash_password(data.password), username=username)
    code = set_recovery_code(user)
    session.add(user)
    session.commit()
    session.refresh(user)
    return TokenOut(access_token=token_for(user), recovery_code=code)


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
        has_recovery_code=bool(user.recovery_hash),
    )


@router.post("/recover", response_model=TokenOut)
def recover(data: RecoverIn, request: Request, session: SessionDep):
    """Set a new password with the recovery code. The code is used up: a new one comes back to save.
    Every other device is signed out, in case someone else was using the account."""
    email = data.email.lower()
    account, ip = (rl.RECOVER_ACCOUNT, email), (rl.RECOVER_IP, rl.client_ip(request))
    rl.check(session, account, ip)
    user = session.exec(select(User).where(User.email == email)).first()
    # One answer for an unknown email and a wrong code, like login.
    if not check_recovery_code(user, data.code) or user is None:
        rl.record(session, account, ip)
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong email or recovery code")
    rl.clear(session, *account)
    rl.clear(session, rl.LOGIN_ACCOUNT, email)  # a locked-out owner can sign in again right away
    user.hashed_password = hash_password(data.new_password)
    sign_out_everywhere(user)
    code = set_recovery_code(user)
    session.add(user)
    session.commit()
    return TokenOut(access_token=token_for(user), recovery_code=code)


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


@router.post("/recovery-code", response_model=RecoveryCodeOut)
def new_recovery_code(data: PasswordIn, user: CurrentUser, session: SessionDep):
    """A fresh code (the old one stops working). Asks for the password, so a phone left open can't make one."""
    confirm_password(session, user, data.password)
    code = set_recovery_code(user)
    session.add(user)
    session.commit()
    return RecoveryCodeOut(recovery_code=code)


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_me(data: PasswordIn, user: CurrentUser, session: SessionDep):
    """Delete the account and everything in it, for good. Asks for the password first."""
    confirm_password(session, user, data.password)
    delete_account(session, user)
