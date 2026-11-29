"""Smart Gym Swap: stand-ins when a machine is taken."""

from app.services import gym_swap
from app.services.exercise_guides import GUIDES
from app.services.workouts import EXERCISES

MUSCLES = {k: (g["primary"], g["secondary"]) for k, g in GUIDES.items()}


def keys(swaps):
    return [s.key for s in swaps]


def test_every_exercise_has_equipment_and_a_pattern():
    assert set(gym_swap.MOVES) == set(EXERCISES)
    for eq, pattern in gym_swap.MOVES.values():
        assert eq in gym_swap.LOAD_FACTOR
        assert pattern


def test_near_patterns_exist():
    patterns = {p for _, p in gym_swap.MOVES.values()}
    for pattern, near in gym_swap.NEAR.items():
        assert pattern in patterns and near <= patterns


def test_bench_busy_suggests_same_angle_with_other_equipment():
    swaps = gym_swap.find_swaps("bench_press", MUSCLES, 80, set(), {})
    assert keys(swaps)[:2] == ["db_bench_press", "chest_press_machine"]
    assert all(s.key != "bench_press" for s in swaps)
    assert swaps[0].same_angle and swaps[0].equipment == "dumbbell"


def test_incline_stays_incline():
    swaps = gym_swap.find_swaps("incline_bench_press", MUSCLES, 60, set(), {})
    assert {"incline_db_press", "incline_machine_press", "smith_incline_press"} <= set(keys(swaps)[:3])


def test_leg_press_busy():
    top = keys(gym_swap.find_swaps("leg_press", MUSCLES, 150, set(), {}))[:3]
    assert "hack_squat" in top or "squat" in top


def test_weights_are_converted_and_rounded():
    # barbell 80 kg -> dumbbells: 80 * 0.4 = 32 kg per hand, a real dumbbell size
    assert gym_swap.convert_weight(80, "barbell", "dumbbell") == 32
    # machine stacks go in 5 kg steps
    assert gym_swap.convert_weight(80, "barbell", "machine") % 5 == 0
    # never below the lightest option, and nothing for bodyweight
    assert gym_swap.convert_weight(10, "barbell", "barbell") == 20
    assert gym_swap.convert_weight(80, "barbell", "bodyweight") is None
    assert gym_swap.convert_weight(None, "barbell", "dumbbell") is None


def test_own_history_beats_the_estimate():
    swaps = gym_swap.find_swaps("bench_press", MUSCLES, 80, set(), {"chest_press_machine": 70})
    machine = next(s for s in swaps if s.key == "chest_press_machine")
    assert machine.suggested_weight_kg == 70 and machine.from_history


def test_exercises_already_in_the_workout_are_skipped():
    swaps = gym_swap.find_swaps("bench_press", MUSCLES, 80, {"db_bench_press"}, {})
    assert "db_bench_press" not in keys(swaps)


def test_unknown_key_returns_nothing():
    assert gym_swap.find_swaps("custom_1", MUSCLES, 50, set(), {}) == []


# ---------------------------------------------------------------- API
def test_swaps_endpoint(client, auth):
    body = {
        "day": "2026-11-20",
        "sets": [{"exercise_key": "chest_press_machine", "set_number": 1, "weight_kg": 65, "reps": 12}],
    }
    client.post("/api/workouts/logs", json=body, headers=auth)

    res = client.get("/api/exercises/bench_press/swaps?weight=80&reps=8-12&exclude=incline_db_press", headers=auth)
    assert res.status_code == 200
    swaps = res.json()
    assert swaps[0]["exercise_key"] == "chest_press_machine"  # done before: preferred
    # 12 reps reached the top of 8-12 last time, so the usual +2.5 kg applies
    assert swaps[0]["suggested_weight_kg"] == 67.5 and swaps[0]["from_history"] is True
    db = next(s for s in swaps if s["exercise_key"] == "db_bench_press")
    assert db["suggested_weight_kg"] == 32 and db["per_hand"] is True
    assert all(s["exercise_key"] != "incline_db_press" for s in swaps)
    assert swaps[0]["name_ar"] and swaps[0]["equipment"] == "machine"


def test_swaps_for_unknown_exercise(client, auth):
    assert client.get("/api/exercises/not_real/swaps", headers=auth).status_code == 404
