"""The built-in food list, its categories, seeding and search."""

import pytest
from sqlmodel import select

from app.models import Food
from app.seed import CATEGORIES, FOODS, seed_foods
from app.services.food_search import normalize


@pytest.mark.parametrize("row", FOODS, ids=[f[1] for f in FOODS])
def test_food_values_are_believable(row):
    _, _, kcal, p, c, f, serving_g, _, _, category = row
    assert category in CATEGORIES
    assert p + c + f <= 100.5  # per 100 g, so the macros cannot weigh more than the food
    assert 0 < serving_g <= 500
    estimate = 4 * p + 4 * c + 9 * f
    # Within 20%, or 10 kcal for light foods: vegetables count fibre as carbs but it gives few calories.
    assert abs(estimate - kcal) <= max(0.2 * kcal, 10), f"{row[1]}: {kcal} kcal vs {estimate:.0f} from macros"


def test_names_are_unique():
    assert len({f[1] for f in FOODS}) == len(FOODS)
    assert len({f[0] for f in FOODS}) == len(FOODS)


def test_every_category_has_foods():
    assert {f[9] for f in FOODS} == set(CATEGORIES)


def test_seeding_adds_new_foods_without_touching_old_ones(session):
    session.delete(session.exec(select(Food).where(Food.name_en == "Kunafa")).one())
    rice = session.exec(select(Food).where(Food.name_en == "White rice, cooked")).one()
    rice_id, rice.category = rice.id, ""
    session.commit()

    seed_foods(session)

    assert session.exec(select(Food).where(Food.name_en == "Kunafa")).one().category == "snacks"
    rice = session.get(Food, rice_id)  # same row, same id, so logged meals keep pointing at it
    assert rice.category == "grains"
    assert len(session.exec(select(Food).where(Food.owner_id == None)).all()) == len(FOODS)  # noqa: E711


def test_seeding_renames_the_old_approx_names(session):
    kabsa = session.exec(select(Food).where(Food.name_en == "Chicken kabsa")).one()
    kabsa.name_en = "Chicken kabsa (approx.)"
    session.commit()
    seed_foods(session)
    assert session.get(Food, kabsa.id).name_en == "Chicken kabsa"
    assert len(session.exec(select(Food).where(Food.name_en.startswith("Chicken kabsa"))).all()) == 1


def test_normalize_handles_common_arabic_spellings():
    assert normalize("أفوكادو") == normalize("افوكادو")
    assert normalize("بيضة") == normalize("بيضه")
    assert normalize("حُمّص") == "حمص"
    assert normalize("  White   RICE ") == "white rice"


def test_search_forgives_arabic_spelling(client, auth):
    names = [f["name_en"] for f in client.get("/api/foods", params={"q": "افوكادو"}, headers=auth).json()]
    assert names == ["Avocado"]


def test_search_puts_name_starts_first(client, auth):
    names = [f["name_en"] for f in client.get("/api/foods", params={"q": "rice"}, headers=auth).json()]
    assert names[0].lower().startswith("rice") or names[0].startswith("White rice")
    assert "Brown rice, cooked" in names


def test_search_by_category(client, auth):
    drinks = client.get("/api/foods", params={"category": "drinks"}, headers=auth).json()
    assert drinks and all(f["category"] == "drinks" for f in drinks)
    hot = client.get("/api/foods", params={"category": "drinks", "q": "قهوة"}, headers=auth).json()
    assert {f["name_en"] for f in hot} == {"Arabic coffee", "Americano"}


def test_my_foods_category_shows_only_custom_foods(client, auth):
    food = {"name_ar": "شوفان أمي", "name_en": "Mum's oats", "calories": 380, "protein": 13, "carbs": 60, "fat": 7}
    client.post("/api/foods", json=food, headers=auth)
    mine = client.get("/api/foods", params={"category": "mine"}, headers=auth).json()
    assert [f["name_en"] for f in mine] == ["Mum's oats"]


def test_unknown_category_is_rejected(client, auth):
    assert client.get("/api/foods", params={"category": "pizza"}, headers=auth).status_code == 422
