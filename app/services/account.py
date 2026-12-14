"""Resetting a forgotten password with a code sent by email, and deleting an account with everything in it.

Example: Sara forgets her password. She enters her email, gets "482 913" in her inbox, types it with a new
password within 15 minutes, and she's in. Only a bcrypt hash of the code is stored, like a password.
"""

import secrets
from datetime import UTC, datetime, timedelta

from sqlmodel import Session, col, delete, or_, select

from app.models import (
    CoachMessage,
    CoachWeekly,
    CustomExercise,
    Follow,
    Food,
    MealEntry,
    MealPlanPrefs,
    Nudge,
    PlanDay,
    PlanExercise,
    Profile,
    Recipe,
    RecipeIngredient,
    SavedMeal,
    SavedMealItem,
    SetLog,
    User,
    WaterLog,
    WeightLog,
    WorkoutLike,
    WorkoutLog,
    WorkoutPlan,
)
from app.security import hash_password, verify_password

RESET_MINUTES = 15
RESET_MAX_TRIES = 5


def new_reset_code() -> str:
    """Six digits, like '482913'. Guessing one is 1 in a million, and a code allows only 5 tries."""
    return f"{secrets.randbelow(1_000_000):06d}"


def normalize_code(code: str) -> str:
    """Digits only: people paste '482 913' or type Arabic digits (٤٨٢٩١٣) from the phone keyboard."""
    return "".join(str(int(ch)) for ch in code if ch.isdecimal())


def start_reset(user: User) -> str:
    """A fresh code for this user (an older one stops working). Returns it to be emailed; only its hash is kept."""
    code = new_reset_code()
    user.reset_code_hash = hash_password(code)
    user.reset_expires_at = datetime.now(UTC) + timedelta(minutes=RESET_MINUTES)
    user.reset_attempts = 0
    return code


def check_reset_code(user: User | None, code: str) -> bool:
    """True if the code is right, still fresh and not out of tries. A wrong try uses one up.

    Always runs one bcrypt check, even with no user or no code, so the answer time gives nothing away.
    """
    live = bool(
        user
        and user.reset_code_hash
        and user.reset_expires_at
        and _aware(user.reset_expires_at) > datetime.now(UTC)
        and user.reset_attempts < RESET_MAX_TRIES
    )
    ok = verify_password(normalize_code(code), user.reset_code_hash if live else None)
    if live and not ok:
        user.reset_attempts += 1
        if user.reset_attempts >= RESET_MAX_TRIES:
            clear_reset(user)  # used up: a new code has to be asked for
    return ok


def clear_reset(user: User) -> None:
    user.reset_code_hash = None
    user.reset_expires_at = None
    user.reset_attempts = 0


def _aware(moment: datetime) -> datetime:
    return moment if moment.tzinfo else moment.replace(tzinfo=UTC)  # SQLite hands times back without a zone


def delete_account(session: Session, user: User) -> None:
    """Delete the user and every row that belongs to them, children before parents.

    The order matters because rows point at each other: a set belongs to a workout, a recipe's
    ingredient points at a food. Deleting a parent first would break those links.
    """
    uid = user.id
    log_ids = select(WorkoutLog.id).where(WorkoutLog.user_id == uid)
    plan_ids = select(WorkoutPlan.id).where(WorkoutPlan.user_id == uid)
    day_ids = select(PlanDay.id).where(col(PlanDay.plan_id).in_(plan_ids))
    food_ids = select(Food.id).where(Food.owner_id == uid)
    saved_ids = select(SavedMeal.id).where(SavedMeal.user_id == uid)
    recipe_ids = select(Recipe.id).where(Recipe.user_id == uid)

    statements = [
        # workouts: likes (theirs, and others' on their workouts), sets, then the workouts
        delete(WorkoutLike).where(or_(WorkoutLike.user_id == uid, col(WorkoutLike.workout_log_id).in_(log_ids))),
        delete(SetLog).where(col(SetLog.workout_log_id).in_(log_ids)),
        delete(WorkoutLog).where(WorkoutLog.user_id == uid),
        # the plan: exercises, days, plans
        delete(PlanExercise).where(col(PlanExercise.plan_day_id).in_(day_ids)),
        delete(PlanDay).where(col(PlanDay.plan_id).in_(plan_ids)),
        delete(WorkoutPlan).where(WorkoutPlan.user_id == uid),
        delete(CustomExercise).where(CustomExercise.user_id == uid),
        # food: what points at their foods first, then the foods
        delete(MealEntry).where(or_(MealEntry.user_id == uid, col(MealEntry.food_id).in_(food_ids))),
        delete(SavedMealItem).where(
            or_(col(SavedMealItem.saved_meal_id).in_(saved_ids), col(SavedMealItem.food_id).in_(food_ids))
        ),
        delete(SavedMeal).where(SavedMeal.user_id == uid),
        delete(RecipeIngredient).where(
            or_(col(RecipeIngredient.recipe_id).in_(recipe_ids), col(RecipeIngredient.food_id).in_(food_ids))
        ),
        delete(Recipe).where(Recipe.user_id == uid),
        delete(Food).where(Food.owner_id == uid),
        # everything else that holds their id
        delete(WeightLog).where(WeightLog.user_id == uid),
        delete(WaterLog).where(WaterLog.user_id == uid),
        delete(MealPlanPrefs).where(MealPlanPrefs.user_id == uid),
        delete(CoachMessage).where(CoachMessage.user_id == uid),
        delete(CoachWeekly).where(CoachWeekly.user_id == uid),
        delete(Nudge).where(or_(Nudge.from_id == uid, Nudge.to_id == uid)),
        delete(Follow).where(or_(Follow.follower_id == uid, Follow.followee_id == uid)),
        delete(Profile).where(Profile.user_id == uid),
    ]
    for statement in statements:
        session.exec(statement)
    session.delete(user)
    session.commit()
