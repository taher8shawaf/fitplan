"""Deleting an account with everything in it."""

from datetime import date
from pathlib import Path

from sqlmodel import SQLModel, func, select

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

EMAIL, PASSWORD = "lina@example.com", "strongpass1"


def register(client, email=EMAIL):
    res = client.post("/api/auth/register", json={"email": email, "name": "Lina", "password": PASSWORD})
    assert res.status_code == 201
    return res.json()


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


# ---------------------------------------------------------------- deleting an account


def fill_everything(session, uid, friend_id, follow=True):
    """One row in every table that can hold this user's data, some of them tied to the friend."""
    day = date(2026, 12, 1)
    rice = session.exec(select(Food).where(Food.owner_id == None)).first()  # noqa: E711
    own = Food(name_ar="شوربة", name_en="Soup", calories=50, protein=3, carbs=6, fat=1, owner_id=uid, kind="recipe")
    session.add(own)
    session.flush()
    plan = WorkoutPlan(user_id=uid, split="full_body")
    session.add(plan)
    session.flush()
    pday = PlanDay(plan_id=plan.id, weekday=0, day_type="full_a")
    session.add(pday)
    session.flush()
    session.add(PlanExercise(plan_day_id=pday.id, exercise_key="squat", sets=3, reps="8-12"))
    log = WorkoutLog(user_id=uid, plan_day_id=pday.id, day=day)
    session.add(log)
    session.flush()
    session.add(SetLog(workout_log_id=log.id, exercise_key="squat", set_number=1, weight_kg=60, reps=8))
    session.add(WorkoutLike(user_id=friend_id, workout_log_id=log.id))  # the friend liked their workout
    session.add(CustomExercise(user_id=uid, name_ar="تمرين", name_en="Move"))
    session.add(MealEntry(user_id=uid, food_id=rice.id, day=day, meal_type="lunch", grams=150))
    meal = SavedMeal(user_id=uid, name="Lunch")
    recipe = Recipe(user_id=uid, food_id=own.id, servings=2, total_weight_g=500)
    session.add_all([meal, recipe])
    session.flush()
    session.add(SavedMealItem(saved_meal_id=meal.id, food_id=own.id, grams=200))
    session.add(RecipeIngredient(recipe_id=recipe.id, food_id=rice.id, grams=300))
    session.add(WeightLog(user_id=uid, day=day, weight_kg=80))
    session.add(WaterLog(user_id=uid, day=day, ml=500))
    session.add(MealPlanPrefs(user_id=uid))
    session.add(CoachMessage(user_id=uid, role="user", content="hi", day=day))
    session.add(CoachWeekly(user_id=uid, week_start=day, lang="en", text="Good week"))
    session.add(Nudge(from_id=friend_id, to_id=uid, day=day))
    if follow:  # both directions, once
        session.add(Follow(follower_id=uid, followee_id=friend_id))
        session.add(Follow(follower_id=friend_id, followee_id=uid))
    session.add(Profile(user_id=uid, sex="female", age=28, height_cm=165, weight_kg=60))
    session.commit()


def counts(session):
    return {t.__name__: session.exec(select(func.count()).select_from(t)).one() for t in TABLES}


TABLES = [
    WorkoutPlan, PlanDay, PlanExercise, WorkoutLog, SetLog, WorkoutLike, CustomExercise, MealEntry, SavedMeal,
    SavedMealItem, Recipe, RecipeIngredient, WeightLog, WaterLog, MealPlanPrefs, CoachMessage, CoachWeekly, Nudge,
    Follow, Profile,
]  # fmt: skip


def test_every_table_with_user_data_is_covered():
    """A new table that points at a user must be added to delete_account (and to TABLES above)."""
    from app.services import account

    pointing = set()
    for table in SQLModel.metadata.sorted_tables:
        if table.name == "user":
            continue
        refs = {fk.column.table.name for col in table.columns for fk in col.foreign_keys}
        if refs & {"user", "workoutlog", "workoutplan", "planday", "savedmeal", "recipe"}:
            pointing.add(table.name)
    covered = {t.__tablename__ for t in TABLES} | {"food"}  # food: only the user's own foods; built-ins stay
    assert pointing <= covered, pointing - covered
    source = Path(account.__file__).read_text()
    assert all(f"delete({t.__name__})" in source for t in [*TABLES, Food])


def test_delete_account_removes_everything_and_keeps_the_friend(client, session):
    me = register(client)
    friend = register(client, email="omar@example.com")
    uid, friend_id = 1, 2
    fill_everything(session, uid, friend_id)
    fill_everything(session, friend_id, uid, follow=False)
    before = counts(session)

    res = client.request("DELETE", "/api/auth/me", json={"password": PASSWORD}, headers=bearer(me["access_token"]))
    assert res.status_code == 204

    session.expire_all()
    assert session.get(User, uid) is None
    assert session.exec(select(Food).where(Food.owner_id == uid)).first() is None
    after = counts(session)
    for name, n in after.items():
        assert n < before[name], name  # every table lost the deleted user's rows
    # what tied the two together is gone in both directions; the friend's own rows stay
    assert after["Follow"] == 0 and after["Nudge"] == 0 and after["WorkoutLike"] == 0
    assert after["SetLog"] == 1 and after["Profile"] == 1
    # the friend still signs in and keeps their plan
    assert client.get("/api/auth/me", headers=bearer(friend["access_token"])).status_code == 200
    assert session.exec(select(WorkoutPlan).where(WorkoutPlan.user_id == friend_id)).first()
    # the old token no longer works
    assert client.get("/api/auth/me", headers=bearer(me["access_token"])).status_code == 401


def test_delete_account_needs_the_right_password(client):
    me = register(client)
    res = client.request("DELETE", "/api/auth/me", json={"password": "wrong"}, headers=bearer(me["access_token"]))
    assert res.status_code == 403
    assert client.get("/api/auth/me", headers=bearer(me["access_token"])).status_code == 200


def test_the_email_can_sign_up_again_after_deleting(client):
    me = register(client)
    client.request("DELETE", "/api/auth/me", json={"password": PASSWORD}, headers=bearer(me["access_token"]))
    assert register(client)["access_token"]
