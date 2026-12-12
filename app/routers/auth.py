from fastapi import APIRouter, HTTPException, status
from sqlmodel import select

from app.deps import CurrentUser, SessionDep
from app.models import User
from app.schemas import LoginIn, PasswordIn, RecoverIn, RecoveryCodeOut, RegisterIn, TokenOut, UserOut
from app.security import create_access_token, hash_password, verify_password
from app.services.account import check_recovery_code, delete_account, set_recovery_code
from app.services.social import normalize_username, unique_username, valid_username

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=TokenOut, status_code=status.HTTP_201_CREATED)
def register(data: RegisterIn, session: SessionDep):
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
    return TokenOut(access_token=create_access_token(user.id), recovery_code=code)


@router.post("/login", response_model=TokenOut)
def login(data: LoginIn, session: SessionDep):
    user = session.exec(select(User).where(User.email == data.email.lower())).first()
    # Same error for unknown email and wrong password, so attackers can't probe accounts.
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid email or password")
    return TokenOut(access_token=create_access_token(user.id))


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
def recover(data: RecoverIn, session: SessionDep):
    """Set a new password with the recovery code. The code is used up: a new one comes back to save."""
    user = session.exec(select(User).where(User.email == data.email.lower())).first()
    # One answer for an unknown email and a wrong code, like login.
    if not user or not check_recovery_code(user, data.code):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong email or recovery code")
    user.hashed_password = hash_password(data.new_password)
    code = set_recovery_code(user)
    session.add(user)
    session.commit()
    return TokenOut(access_token=create_access_token(user.id), recovery_code=code)


@router.post("/recovery-code", response_model=RecoveryCodeOut)
def new_recovery_code(data: PasswordIn, user: CurrentUser, session: SessionDep):
    """A fresh code (the old one stops working). Asks for the password, so a phone left open can't make one."""
    if not verify_password(data.password, user.hashed_password):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Wrong password")
    code = set_recovery_code(user)
    session.add(user)
    session.commit()
    return RecoveryCodeOut(recovery_code=code)


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_me(data: PasswordIn, user: CurrentUser, session: SessionDep):
    """Delete the account and everything in it, for good. Asks for the password first."""
    if not verify_password(data.password, user.hashed_password):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Wrong password")
    delete_account(session, user)
