from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator

from app.models import ActivityLevel, Goal, MealType, Sex

# ---------- Auth ----------
# The passwords guessed first in every leak. Rejecting them stops the easiest attacks.
COMMON_PASSWORDS = frozenset(
    """12345678 123456789 1234567890 0123456789 87654321 11111111 00000000 12341234 12121212 11223344
    password password1 password12 password123 passw0rd p@ssw0rd qwertyui qwerty123 qwertyuiop 1q2w3e4r
    1q2w3e4r5t 1qaz2wsx zaq12wsx asdfghjk asdf1234 abcd1234 abc12345 abcdefgh iloveyou princess sunshine
    football baseball superman batman123 welcome1 letmein1 trustno1 starwars dragon12 monkey12 master12
    whatever computer internet freedom1 changeme fitplan1 fitplan123 gym12345 bodybuilding 1234qwer
    aa123456 a1234567 a12345678 q1w2e3r4 123qweasd qweasdzxc 55555555 66666666 77777777 88888888
    99999999 22222222 33333333 44444444 123123123 12344321 147258369 987654321 13579246 31415926""".split()  # noqa: SIM905  (easier to read as one block)
)


def strong_password(password: str) -> str:
    """Rules for a new password, on top of 8-128 characters. Each message is also a key the app translates."""
    if len(password.encode()) > 72:  # bcrypt's limit; an Arabic letter takes 2 bytes
        raise ValueError("Password is too long")
    if password.lower() in COMMON_PASSWORDS or len(set(password)) < 4:
        raise ValueError("Password is too easy to guess")
    return password


class RegisterIn(BaseModel):
    email: EmailStr
    name: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=8, max_length=128)
    username: str | None = Field(default=None, max_length=21)

    _check_password = field_validator("password")(strong_password)

    @model_validator(mode="after")
    def password_not_email(self):
        if self.password.lower() in {str(self.email).lower(), str(self.email).split("@")[0].lower()}:
            raise ValueError("Password is too easy to guess")
        return self


class LoginIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    # Only right after sign-up or a reset: the new recovery code, shown once and never stored in clear.
    recovery_code: str | None = None


class PasswordIn(BaseModel):
    """Confirms it is really the owner before a sensitive change (a new recovery code, deleting the account)."""

    password: str = Field(min_length=1, max_length=128)


class RecoverIn(BaseModel):
    email: EmailStr
    code: str = Field(min_length=12, max_length=40)
    new_password: str = Field(min_length=8, max_length=128)

    _check_password = field_validator("new_password")(strong_password)


class ChangePasswordIn(BaseModel):
    current_password: str = Field(min_length=1, max_length=128)
    new_password: str = Field(min_length=8, max_length=128)

    _check_password = field_validator("new_password")(strong_password)


class RecoveryCodeOut(BaseModel):
    recovery_code: str


class UserOut(BaseModel):
    id: int
    email: str
    name: str
    username: str | None = None
    is_private: bool = False
    has_recovery_code: bool = False


class SocialSettingsIn(BaseModel):
    username: str | None = Field(default=None, max_length=21)
    is_private: bool | None = None


class PublicUser(BaseModel):
    username: str
    name: str
    is_following: bool = False
    follows_you: bool = False
    followers: int = 0
    following: int = 0


class FeedExercise(BaseModel):
    key: str
    name_ar: str
    name_en: str
    sets: int
    best_weight_kg: float
    best_reps: int


class FeedItem(BaseModel):
    id: int
    user: PublicUser
    day: date
    created_at: datetime
    title_ar: str | None
    title_en: str | None
    sets_count: int
    volume_kg: float
    exercises: list[FeedExercise]
    likes: int
    liked_by_me: bool
    is_mine: bool


class ProfileView(BaseModel):
    user: PublicUser
    is_me: bool
    is_private: bool
    workouts_count: int | None  # None when hidden
    workouts: list[FeedItem]


# ---------- Profile ----------
class ProfileIn(BaseModel):
    sex: Sex
    age: int = Field(ge=14, le=100)
    height_cm: float = Field(ge=120, le=230)
    weight_kg: float = Field(ge=35, le=300)
    activity_level: ActivityLevel = ActivityLevel.moderate
    goal: Goal = Goal.maintain


class TargetsOut(BaseModel):
    bmr: int
    tdee: int
    formula_tdee: int
    tdee_source: str
    activity_factor: float
    calories: int
    calorie_change: int
    weekly_change_kg: float
    goal_calories: dict[str, int]
    protein_g: int
    protein_min_g: int
    protein_max_g: int
    carbs_g: int
    fat_g: int
    fat_min_g: int
    fat_max_g: int
    floor_applied: bool


class ProfileOut(ProfileIn):
    targets: TargetsOut


# ---------- Workouts ----------
class GeneratePlanIn(BaseModel):
    weekdays: list[int] = Field(description="Training days, 0=Monday ... 6=Sunday", min_length=2, max_length=6)

    @field_validator("weekdays")
    @classmethod
    def valid_days(cls, v: list[int]) -> list[int]:
        if any(d < 0 or d > 6 for d in v):
            raise ValueError("weekdays must be between 0 (Monday) and 6 (Sunday)")
        if len(set(v)) != len(v):
            raise ValueError("weekdays must be unique")
        return sorted(v)


class PlanDayIn(BaseModel):
    weekday: int = Field(ge=0, le=6)
    title: str | None = Field(default=None, max_length=40)


class PlanDayUpdateIn(BaseModel):
    weekday: int | None = Field(default=None, ge=0, le=6)
    title: str | None = Field(default=None, max_length=40)


class CustomPlanIn(BaseModel):
    days: list[PlanDayIn] = Field(default_factory=list, max_length=7)

    @field_validator("days")
    @classmethod
    def unique_weekdays(cls, v: list[PlanDayIn]) -> list[PlanDayIn]:
        if len({d.weekday for d in v}) != len(v):
            raise ValueError("weekdays must be unique")
        return v


class MoveIn(BaseModel):
    direction: Literal["up", "down"]


class CustomExerciseIn(BaseModel):
    name_ar: str = Field(min_length=1, max_length=60)
    name_en: str = Field(min_length=1, max_length=60)
    muscle: str = Field(default="other", max_length=20)


class ExerciseOut(BaseModel):
    id: int
    exercise_key: str
    name_ar: str
    name_en: str
    muscle: str
    sets: int
    reps: str
    last_sets: list[dict] = []
    suggested_weight_kg: float | None = None


class PlanDayOut(BaseModel):
    id: int
    weekday: int
    day_type: str
    title: str | None = None
    title_ar: str
    title_en: str
    exercises: list[ExerciseOut]


class PlanOut(BaseModel):
    id: int
    split: str
    split_ar: str
    split_en: str
    days: list[PlanDayOut]


class TodayOut(BaseModel):
    date: date
    has_plan: bool
    is_rest_day: bool
    day: PlanDayOut | None = None
    logged: bool = False


class ExerciseAddIn(BaseModel):
    exercise_key: str = Field(min_length=1, max_length=60)
    sets: int = Field(default=3, ge=1, le=15)
    reps: str = Field(default="8-12", min_length=1, max_length=20)


class ExerciseUpdateIn(BaseModel):
    sets: int | None = Field(default=None, ge=1, le=15)
    reps: str | None = Field(default=None, min_length=1, max_length=20)


class SetIn(BaseModel):
    exercise_key: str = Field(min_length=1, max_length=60)
    set_number: int = Field(ge=1, le=20)
    weight_kg: float = Field(ge=0, le=600)
    reps: int = Field(ge=0, le=100)


class WorkoutLogIn(BaseModel):
    day: date
    plan_day_id: int | None = None
    notes: str | None = Field(default=None, max_length=500)
    sets: list[SetIn] = Field(min_length=1, max_length=200)


class WorkoutLogOut(BaseModel):
    id: int
    day: date
    plan_day_id: int | None
    notes: str | None
    sets: list[SetIn]


class ProgressPoint(BaseModel):
    day: date
    max_weight_kg: float
    best_set_reps: int
    estimated_1rm: float


# ---------- Nutrition ----------
class FoodIn(BaseModel):
    name_ar: str = Field(min_length=1, max_length=100)
    name_en: str = Field(min_length=1, max_length=100)
    calories: float = Field(ge=0, le=900)
    protein: float = Field(ge=0, le=100)
    carbs: float = Field(ge=0, le=100)
    fat: float = Field(ge=0, le=100)
    serving_g: float = Field(default=100, gt=0, le=2000)
    serving_ar: str = Field(default="100 غ", max_length=60)
    serving_en: str = Field(default="100 g", max_length=60)


class FoodOut(FoodIn):
    id: int
    is_custom: bool
    kind: str = "food"
    category: str = ""


class BatchItemIn(BaseModel):
    food_id: int | None = None
    food: FoodIn | None = None  # a new food to create on the fly
    grams: float = Field(gt=0, le=3000)

    @model_validator(mode="after")
    def one_source(self):
        if (self.food_id is None) == (self.food is None):
            raise ValueError("give exactly one of food_id or food")
        return self


class BatchMealIn(BaseModel):
    day: date
    meal_type: MealType
    items: list[BatchItemIn] = Field(min_length=1, max_length=20)


class MealIn(BaseModel):
    day: date
    meal_type: MealType
    food_id: int
    grams: float = Field(gt=0, le=3000)


class Macros(BaseModel):
    calories: float
    protein: float
    carbs: float
    fat: float


class MealEntryOut(BaseModel):
    id: int
    day: date
    meal_type: MealType
    food_id: int
    food_ar: str
    food_en: str
    grams: float
    macros: Macros


class DayNutritionOut(BaseModel):
    day: date
    entries: list[MealEntryOut]
    totals: Macros
    targets: TargetsOut | None
    remaining: Macros | None


# ---------- Quick add, copy, saved meals, recipes ----------
class QuickAddIn(BaseModel):
    day: date
    meal_type: MealType
    name: str = Field(default="", max_length=60)
    calories: float = Field(gt=0, le=5000)
    protein: float = Field(default=0, ge=0, le=400)
    carbs: float = Field(default=0, ge=0, le=800)
    fat: float = Field(default=0, ge=0, le=400)


class CopyMealsIn(BaseModel):
    from_day: date
    to_day: date
    meal_type: MealType | None = None  # None = the whole day


class FoodAmount(BaseModel):
    food_id: int
    grams: float = Field(gt=0, le=3000)


class SavedMealIn(BaseModel):
    name: str = Field(min_length=1, max_length=60)
    items: list[FoodAmount] = Field(min_length=1, max_length=30)


class SavedMealItemOut(BaseModel):
    food_id: int
    food_ar: str
    food_en: str
    grams: float


class SavedMealOut(BaseModel):
    id: int
    name: str
    items: list[SavedMealItemOut]
    totals: Macros


class LogSavedMealIn(BaseModel):
    day: date
    meal_type: MealType


class RecipeIn(BaseModel):
    name_ar: str = Field(min_length=1, max_length=100)
    name_en: str = Field(min_length=1, max_length=100)
    servings: int = Field(ge=1, le=50)
    ingredients: list[FoodAmount] = Field(min_length=1, max_length=40)
    cooked_weight_g: float | None = Field(default=None, gt=0, le=50000)


class RecipeOut(BaseModel):
    id: int
    food: FoodOut
    servings: int
    total_weight_g: float
    per_serving: Macros
    ingredients: list[SavedMealItemOut]


# ---------- Water & weight ----------
class WaterIn(BaseModel):
    day: date
    ml: int = Field(ge=-5000, le=5000, description="amount to add (negative to remove)")


class WaterOut(BaseModel):
    day: date
    ml: int
    goal_ml: int


class WeightIn(BaseModel):
    day: date
    weight_kg: float = Field(ge=30, le=300)


class WeightOut(BaseModel):
    day: date
    weight_kg: float


class AdaptiveOut(BaseModel):
    status: str  # "collecting" or "ready"
    window_days: int
    weigh_ins: int
    weigh_ins_needed: int
    logged_days: int
    logged_days_needed: int
    span_days: int
    span_days_needed: int
    estimated_tdee: int | None = None
    formula_tdee: int | None = None
    avg_intake: int | None = None
    weekly_change_kg: float | None = None
    suggested_calories: int | None = None
    applied: bool = False
