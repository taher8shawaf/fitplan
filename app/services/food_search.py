"""Food search that forgives the usual Arabic spelling differences.

People type "بيضه" for "بيضة", "افوكادو" for "أفوكادو" and "حمص" for "حُمّص". A plain SQL
LIKE misses all of those, so names are normalized first and matched in Python. The food
list is small (a few hundred rows), so this stays fast.
"""

import re

from app.models import Food

_TASHKEEL = re.compile("[ً-ْٰـ]")  # harakat, superscript alef, tatweel
_LETTERS = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ة": "ه", "ى": "ي", "ؤ": "و", "ئ": "ي"})


def normalize(text: str) -> str:
    """Lower-case, drop tashkeel and unify letters that people write interchangeably."""
    text = _TASHKEEL.sub("", text.lower()).translate(_LETTERS)
    return " ".join(text.split())


def _rank(food: Food, query: str) -> int | None:
    """0 = a name starts with the query, 1 = a word starts with it, 2 = it appears inside. None = no match."""
    best = None
    for name in (normalize(food.name_ar), normalize(food.name_en)):
        if name.startswith(query):
            return 0
        if any(word.startswith(query) for word in name.split()):
            best = 1
        elif query in name and best is None:
            best = 2
    return best


def search(foods: list[Food], q: str, category: str = "", limit: int = 60) -> list[Food]:
    """Filter by category, then match the query. Custom foods come first when there is no query."""
    if category:
        foods = [f for f in foods if f.category == category]
    query = normalize(q)
    if not query:
        return sorted(foods, key=lambda f: (f.owner_id is None, f.id or 0))[:limit]
    ranked = [(r, f) for f in foods if (r := _rank(f, query)) is not None]
    ranked.sort(key=lambda pair: (pair[0], len(pair[1].name_en), pair[1].id or 0))
    return [f for _, f in ranked[:limit]]
