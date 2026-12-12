"""Recovery codes (reset a forgotten password without email) and deleting an account."""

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
from app.services.account import ALPHABET, new_recovery_code, normalize_code

EMAIL, PASSWORD = "lina@example.com", "strongpass1"


def register(client, email=EMAIL):
    res = client.post("/api/auth/register", json={"email": email, "name": "Lina", "password": PASSWORD})
    assert res.status_code == 201
    return res.json()


def bearer(token):
    return {"Authorization": f"Bearer {token}"}


# ---------------------------------------------------------------- recovery codes


def test_codes_are_readable_and_random():
    codes = {new_recovery_code() for _ in range(200)}
    assert len(codes) == 200
    for code in codes:
        assert len(code) == 14 and code[4] == code[9] == "-"
        assert set(code.replace("-", "")) <= set(ALPHABET)
    assert normalize_code(" k7qm 2xwd-rp9f ") == "K7QM2XWDRP9F"


def test_sign_up_returns_a_recovery_code_once(client):
    body = register(client)
    assert body["recovery_code"]
    me = client.get("/api/auth/me", headers=bearer(body["access_token"])).json()
    assert me["has_recovery_code"] is True
    login = client.post("/api/auth/login", json={"email": EMAIL, "password": PASSWORD}).json()
    assert login.get("recovery_code") is None  # never shown again


def test_recover_sets_a_new_password_and_uses_up_the_code(client, session):
    code = register(client)["recovery_code"]
    res = client.post(
        "/api/auth/recover", json={"email": EMAIL, "code": code.lower().replace("-", " "), "new_password": "newpass123"}
    )
    assert res.status_code == 200
    new_code = res.json()["recovery_code"]
    assert new_code and new_code != code
    assert client.post("/api/auth/login", json={"email": EMAIL, "password": "newpass123"}).status_code == 200
    assert client.post("/api/auth/login", json={"email": EMAIL, "password": PASSWORD}).status_code == 401
    # the old code is used up
    again = client.post("/api/auth/recover", json={"email": EMAIL, "code": code, "new_password": "another123"})
    assert again.status_code == 401
    assert "recovery_code" not in str(session.get(User, 1).recovery_hash)  # only a hash is stored


def test_recover_gives_one_answer_for_wrong_code_and_unknown_email(client):
    register(client)
    wrong_code = client.post(
        "/api/auth/recover", json={"email": EMAIL, "code": "AAAA-BBBB-CCCC", "new_password": "Fresh-pass-42"}
    )
    no_user = client.post(
        "/api/auth/recover",
        json={"email": "nobody@example.com", "code": "AAAA-BBBB-CCCC", "new_password": "Fresh-pass-42"},
    )
    assert wrong_code.status_code == no_user.status_code == 401
    assert wrong_code.json() == no_user.json()


def test_recover_validates_the_new_password(client):
    code = register(client)["recovery_code"]
    res = client.post("/api/auth/recover", json={"email": EMAIL, "code": code, "new_password": "short"})
    assert res.status_code == 422


def test_new_code_needs_the_password_and_replaces_the_old_one(client):
    body = register(client)
    headers = bearer(body["access_token"])
    assert client.post("/api/auth/recovery-code", json={"password": "wrong"}, headers=headers).status_code == 403
    res = client.post("/api/auth/recovery-code", json={"password": PASSWORD}, headers=headers)
    assert res.status_code == 200
    old = client.post(
        "/api/auth/recover", json={"email": EMAIL, "code": body["recovery_code"], "new_password": "Fresh-pass-42"}
    )
    assert old.status_code == 401
    new = client.post(
        "/api/auth/recover", json={"email": EMAIL, "code": res.json()["recovery_code"], "new_password": "Fresh-pass-42"}
    )
    assert new.status_code == 200


def test_account_from_before_codes_has_none(client, session):
    body = register(client)
    user = session.get(User, 1)
    user.recovery_hash = None
    session.commit()
    assert client.get("/api/auth/me", headers=bearer(body["access_token"])).json()["has_recovery_code"] is False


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


def test_saving_social_settings_keeps_the_recovery_code_flag(client):
    headers = bearer(register(client)["access_token"])
    res = client.patch("/api/me/social", json={"is_private": True}, headers=headers)
    assert res.status_code == 200, res.text
    assert res.json()["has_recovery_code"] is True
