"""Account recovery codes and deleting an account with everything in it.

Recovery code: FitPlan sends no email, so a forgotten password is reset with a one-time code the
user saved when they signed up (or made later in Settings). Only a bcrypt hash of the code is
stored, like a password. 12 characters from a 31-letter alphabet is about 59 bits, far too many
to guess, and every check costs a bcrypt round.
"""

import secrets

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

# No 0/O, 1/I/L: letters people misread when they copy a code from a screenshot.
ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"
GROUPS, GROUP_LEN = 3, 4


def new_recovery_code() -> str:
    """A fresh code like 'K7QM-2XWD-RP9F'."""
    chars = [secrets.choice(ALPHABET) for _ in range(GROUPS * GROUP_LEN)]
    return "-".join("".join(chars[i : i + GROUP_LEN]) for i in range(0, len(chars), GROUP_LEN))


def normalize_code(code: str) -> str:
    """Forgive case, spaces and dashes: 'k7qm 2xwd-rp9f' matches 'K7QM-2XWD-RP9F'."""
    return "".join(ch for ch in code.upper() if ch.isalnum())


def set_recovery_code(user: User) -> str:
    """Give the user a new code (the old one stops working) and return it, once, to show them."""
    code = new_recovery_code()
    user.recovery_hash = hash_password(normalize_code(code))
    return code


def check_recovery_code(user: User | None, code: str) -> bool:
    """Always runs one bcrypt check, even with no user or no code, so the answer time gives nothing away."""
    return verify_password(normalize_code(code), user.recovery_hash if user else None)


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
