"""Smart Gym Swap: when the machine is taken, find an exercise that hits the same
muscles at the same angle with equipment that's free, and size the weight for it.
"""

from dataclasses import dataclass

# key -> (equipment, movement pattern). The pattern is the "angle" of the movement:
# two exercises with the same pattern load the muscles the same way.
MOVES: dict[str, tuple[str, str]] = {
    # chest
    "bench_press": ("barbell", "flat_press"),
    "db_bench_press": ("dumbbell", "flat_press"),
    "chest_press_machine": ("machine", "flat_press"),
    "push_up": ("bodyweight", "flat_press"),
    "decline_bench_press": ("barbell", "decline_press"),
    "chest_dip": ("bodyweight", "decline_press"),
    "incline_bench_press": ("barbell", "incline_press"),
    "incline_db_press": ("dumbbell", "incline_press"),
    "incline_machine_press": ("machine", "incline_press"),
    "smith_incline_press": ("smith", "incline_press"),
    "db_fly": ("dumbbell", "fly"),
    "pec_deck": ("machine", "fly"),
    "cable_fly": ("cable", "fly"),
    "incline_db_fly": ("dumbbell", "incline_fly"),
    "low_cable_fly": ("cable", "incline_fly"),
    "db_pullover": ("dumbbell", "pullover"),
    "straight_arm_pulldown": ("cable", "pullover"),
    # back
    "deadlift": ("barbell", "deadlift"),
    "rack_pull": ("barbell", "deadlift"),
    "barbell_row": ("barbell", "row"),
    "t_bar_row": ("barbell", "row"),
    "one_arm_db_row": ("dumbbell", "row"),
    "chest_supported_row": ("dumbbell", "row"),
    "machine_row": ("machine", "row"),
    "seated_cable_row": ("cable", "row"),
    "lat_pulldown": ("cable", "vertical_pull"),
    "close_grip_pulldown": ("cable", "vertical_pull"),
    "pull_up": ("bodyweight", "vertical_pull"),
    "chin_up": ("bodyweight", "vertical_pull"),
    "assisted_pull_up": ("machine", "vertical_pull"),
    "back_extension": ("bodyweight", "back_extension"),
    "barbell_shrug": ("barbell", "shrug"),
    "db_shrug": ("dumbbell", "shrug"),
    # shoulders
    "overhead_press": ("barbell", "overhead_press"),
    "db_shoulder_press": ("dumbbell", "overhead_press"),
    "arnold_press": ("dumbbell", "overhead_press"),
    "machine_shoulder_press": ("machine", "overhead_press"),
    "lateral_raise": ("dumbbell", "lateral_raise"),
    "cable_lateral_raise": ("cable", "lateral_raise"),
    "front_raise": ("dumbbell", "front_raise"),
    "rear_delt_fly": ("dumbbell", "rear_delt"),
    "reverse_pec_deck": ("machine", "rear_delt"),
    "face_pull": ("cable", "rear_delt"),
    "upright_row": ("barbell", "upright_row"),
    # biceps
    "barbell_curl": ("barbell", "curl"),
    "ez_bar_curl": ("barbell", "curl"),
    "db_curl": ("dumbbell", "curl"),
    "cable_curl": ("cable", "curl"),
    "incline_db_curl": ("dumbbell", "stretch_curl"),
    "preacher_curl": ("barbell", "preacher_curl"),
    "concentration_curl": ("dumbbell", "preacher_curl"),
    "hammer_curl": ("dumbbell", "hammer_curl"),
    "reverse_curl": ("barbell", "hammer_curl"),
    # triceps
    "triceps_pushdown": ("cable", "pushdown"),
    "rope_pushdown": ("cable", "pushdown"),
    "db_kickback": ("dumbbell", "pushdown"),
    "overhead_triceps": ("dumbbell", "overhead_ext"),
    "cable_overhead_ext": ("cable", "overhead_ext"),
    "skull_crusher": ("barbell", "overhead_ext"),
    "close_grip_bench": ("barbell", "triceps_press"),
    "triceps_dip": ("bodyweight", "triceps_press"),
    # forearms
    "wrist_curl": ("dumbbell", "wrist"),
    "farmers_walk": ("dumbbell", "carry"),
    # legs
    "squat": ("barbell", "squat"),
    "front_squat": ("barbell", "squat"),
    "smith_squat": ("smith", "squat"),
    "hack_squat": ("machine", "squat"),
    "leg_press": ("machine", "squat"),
    "goblet_squat": ("dumbbell", "squat"),
    "bulgarian_split_squat": ("dumbbell", "lunge"),
    "walking_lunge": ("dumbbell", "lunge"),
    "step_up": ("dumbbell", "lunge"),
    "leg_extension": ("machine", "knee_ext"),
    "romanian_deadlift": ("barbell", "hinge"),
    "good_morning": ("barbell", "hinge"),
    "sumo_deadlift": ("barbell", "deadlift"),
    "leg_curl": ("machine", "knee_flex"),
    "seated_leg_curl": ("machine", "knee_flex"),
    "hip_thrust": ("barbell", "glute_bridge"),
    "glute_bridge": ("bodyweight", "glute_bridge"),
    "cable_kickback": ("cable", "glute_kick"),
    "hip_abduction": ("machine", "abduction"),
    "hip_adduction": ("machine", "adduction"),
    "calf_raise": ("machine", "calf"),
    "seated_calf_raise": ("machine", "calf"),
    # core
    "plank": ("bodyweight", "anti_extension"),
    "ab_wheel": ("bodyweight", "anti_extension"),
    "side_plank": ("bodyweight", "anti_rotation"),
    "russian_twist": ("bodyweight", "anti_rotation"),
    "hanging_leg_raise": ("bodyweight", "leg_raise"),
    "lying_leg_raise": ("bodyweight", "leg_raise"),
    "mountain_climber": ("bodyweight", "leg_raise"),
    "crunch": ("bodyweight", "crunch"),
    "cable_crunch": ("cable", "crunch"),
    # cardio
    "treadmill_run": ("machine", "cardio"),
    "incline_walk": ("machine", "cardio"),
    "stationary_bike": ("machine", "cardio"),
    "elliptical": ("machine", "cardio"),
    "rowing_machine": ("machine", "cardio"),
    "stair_climber": ("machine", "cardio"),
    "jump_rope": ("bodyweight", "cardio"),
    "burpee": ("bodyweight", "cardio"),
}

# Patterns that are close enough to stand in for each other when no exact match is free.
NEAR: dict[str, set[str]] = {
    "flat_press": {"incline_press", "decline_press"},
    "incline_press": {"flat_press"},
    "decline_press": {"flat_press"},
    "fly": {"incline_fly", "flat_press"},
    "incline_fly": {"fly", "incline_press"},
    "pullover": {"vertical_pull"},
    "row": {"vertical_pull"},
    "vertical_pull": {"row", "pullover"},
    "deadlift": {"hinge"},
    "hinge": {"deadlift", "back_extension", "knee_flex"},
    "squat": {"lunge"},
    "lunge": {"squat"},
    "knee_ext": {"squat", "lunge"},
    "knee_flex": {"hinge"},
    "glute_bridge": {"glute_kick", "hinge"},
    "glute_kick": {"glute_bridge"},
    "overhead_press": {"incline_press"},
    "lateral_raise": {"upright_row"},
    "rear_delt": {"row"},
    "curl": {"stretch_curl", "preacher_curl", "hammer_curl"},
    "stretch_curl": {"curl"},
    "preacher_curl": {"curl"},
    "hammer_curl": {"curl"},
    "pushdown": {"overhead_ext", "triceps_press"},
    "overhead_ext": {"pushdown"},
    "triceps_press": {"pushdown", "flat_press"},
    "anti_extension": {"leg_raise", "crunch"},
    "crunch": {"leg_raise", "anti_extension"},
    "leg_raise": {"crunch"},
}

# How heavy an exercise feels compared with the barbell version of the same movement.
# Dumbbell weights are per hand. Rough, but gives a sensible first set; the user adjusts.
LOAD_FACTOR = {"barbell": 1.0, "smith": 0.9, "machine": 1.1, "cable": 0.7, "dumbbell": 0.4, "bodyweight": 0.0}
STEP = {"barbell": 2.5, "smith": 2.5, "machine": 5.0, "cable": 2.5, "dumbbell": 2.0, "bodyweight": 0.0}
MIN_LOAD = {"barbell": 20.0, "smith": 10.0, "machine": 5.0, "cable": 2.5, "dumbbell": 2.0, "bodyweight": 0.0}


@dataclass
class Swap:
    key: str
    equipment: str
    same_angle: bool
    score: float
    suggested_weight_kg: float | None
    from_history: bool


def overlap(a: list[str], b: list[str]) -> float:
    sa, sb = set(a), set(b)
    return len(sa & sb) / len(sa | sb) if sa | sb else 0.0


def convert_weight(weight: float | None, from_eq: str, to_eq: str) -> float | None:
    """Translate a working weight between equipment, rounded to what the gym actually has."""
    if not weight or to_eq == "bodyweight" or from_eq == "bodyweight":
        return None
    raw = weight / LOAD_FACTOR[from_eq] * LOAD_FACTOR[to_eq]
    step = STEP[to_eq]
    return max(MIN_LOAD[to_eq], round(raw / step) * step)


def find_swaps(
    key: str,
    muscles: dict[str, tuple[list[str], list[str]]],
    current_weight: float | None,
    exclude: set[str],
    history_weight: dict[str, float],
    limit: int = 4,
) -> list[Swap]:
    """Rank stand-ins for `key`. `history_weight` maps keys the user has done before to
    their suggested next weight, which beats any estimate."""
    if key not in MOVES:
        return []
    equipment, pattern = MOVES[key]
    primary, secondary = muscles.get(key, ([], []))
    out = []
    for other, (eq, pat) in MOVES.items():
        if other == key or other in exclude:
            continue
        exact = pat == pattern
        near = pat in NEAR.get(pattern, set())
        if not (exact or near):
            continue
        o_primary, o_secondary = muscles.get(other, ([], []))
        score = (3.0 if exact else 1.0) + 2 * overlap(primary, o_primary) + 0.5 * overlap(secondary, o_secondary)
        if eq != equipment:
            score += 0.75  # the point is a different station
        if eq == "bodyweight" and equipment != "bodyweight":
            score -= 0.5  # usually too easy to replace a loaded lift
        in_history = other in history_weight
        if in_history:
            score += 0.5  # an exercise they already know
        weight = history_weight[other] if in_history else convert_weight(current_weight, equipment, eq)
        out.append(Swap(other, eq, exact, round(score, 2), weight, in_history))
    out.sort(key=lambda s: -s.score)
    return out[:limit]
