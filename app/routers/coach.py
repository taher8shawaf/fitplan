"""AI personal trainer: chat, proposed plan changes, and a weekly check-in."""

import json
from collections.abc import Callable
from datetime import date, timedelta
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Header, HTTPException, status
from pydantic import BaseModel, Field
from sqlmodel import col, func, select

from app.deps import CurrentUser, SessionDep
from app.models import CoachMessage, CoachWeekly, PlanDay, PlanExercise, Profile, SetLog, WorkoutLog
from app.routers.progress import get_progress, muscle_progress
from app.routers.workouts import active_plan, day_exercises, exercise_info
from app.services import coach
from app.services.nutrition import calculate_targets
from app.services.progress import week_start
from app.services.workouts import DAY_TYPES, EXERCISES

router = APIRouter(prefix="/api/coach", tags=["coach"])
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

LLM = Callable[[str | None, list[dict], bool], coach.LLMReply]


def get_llm() -> LLM:
    """The model call, as a dependency so tests can swap in a fake."""
    return lambda token, messages, tools: coach.call_gateway(token, messages, tools=tools)


LLMDep = Annotated[LLM, Depends(get_llm)]
OidcHeader = Annotated[str | None, Header(alias="x-vercel-oidc-token", include_in_schema=False)]


class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    today: date
    lang: Literal["ar", "en"] = "ar"


class WeeklyIn(BaseModel):
    today: date
    lang: Literal["ar", "en"] = "ar"


# ---------------------------------------------------------------- context for the model
def _name(session, user, key: str) -> str:
    info = exercise_info(session, user, key)
    return info["en"] if info else key


def build_context(session, user, today: date) -> str:
    lines: list[str] = [f"Today: {today} ({DAYS[today.weekday()]})"]
    profile = session.get(Profile, user.id)
    if profile:
        t = calculate_targets(profile)
        lines.append(
            f"Profile: {profile.sex}, {profile.age}y, {profile.height_cm}cm, {profile.weight_kg}kg, "
            f"activity {profile.activity_level}, goal {profile.goal}"
        )
        lines.append(
            f"Targets: {t.calories} kcal/day (burn ~{t.tdee}), protein {t.protein_min_g}-{t.protein_max_g} g "
            f"(best {t.protein_g}), carbs {t.carbs_g} g, fat {t.fat_g} g"
        )
    else:
        lines.append("Profile: not filled in yet")

    plan = active_plan(session, user)
    if plan:
        days = session.exec(select(PlanDay).where(PlanDay.plan_id == plan.id).order_by(col(PlanDay.weekday))).all()
        lines.append("Workout plan (day_id, weekday, title; then plan_exercise_id: exercise_key name sets x reps):")
        for d in days:
            title = d.title or DAY_TYPES.get(d.day_type, DAY_TYPES["custom"])["en"]
            lines.append(f"- day_id {d.id} {DAYS[d.weekday]} {title}")
            for e in day_exercises(session, d.id):
                lines.append(f"    {e.id}: {e.exercise_key} {_name(session, user, e.exercise_key)} {e.sets}x{e.reps}")
    else:
        lines.append("Workout plan: none yet")

    logs = session.exec(
        select(WorkoutLog)
        .where(WorkoutLog.user_id == user.id, WorkoutLog.day >= today - timedelta(days=14))
        .order_by(col(WorkoutLog.day))
    ).all()
    lines.append(f"Workouts in the last 14 days: {len(logs)}")
    for log in logs[-8:]:
        sets = session.exec(select(SetLog).where(SetLog.workout_log_id == log.id)).all()
        best: dict[str, tuple[float, int]] = {}
        for s in sets:
            if s.exercise_key not in best or s.weight_kg > best[s.exercise_key][0]:
                best[s.exercise_key] = (s.weight_kg, s.reps)
        detail = ", ".join(f"{k} {w:g}kg x{r}" for k, (w, r) in list(best.items())[:8])
        lines.append(f"- {log.day}: {len(sets)} sets; best: {detail}")

    m = muscle_progress(user, session, today=today, weeks_ago=0)
    trained = [f"{r['region']} {r['sets']:g} ({r['status']})" for r in m["map"]["regions"]]
    lines.append("Sets per muscle this week (helpers count half; ideal 10-20): " + ", ".join(trained))
    if m["groups"]:
        lines.append(
            "Strength trend, last 8 weeks: " + ", ".join(f"{g['group']} {g['change_pct']:+g}%" for g in m["groups"])
        )

    p = get_progress(user, session, today=today)
    a, n, w = p["adherence"], p["nutrition"], p["weight"]
    lines.append(
        f"Consistency: {a['this_week_done']}/{a['planned_per_week']} workouts this week; "
        f"last finished weeks {a['percent'] if a['percent'] is not None else 'n/a'}%"
    )
    if n["logged_days"]:
        lines.append(
            f"Food, last 7 days ({n['logged_days']} days logged): avg {n['avg_calories']} kcal, "
            f"avg protein {n['avg_protein']} g; calorie target hit {n['calorie_days_on_target']} days, "
            f"protein minimum hit {n['protein_days_on_target']} days"
        )
    else:
        lines.append("Food: nothing logged in the last 7 days")
    if w["weeks"]:
        lines.append("Weekly average weight: " + ", ".join(f"{x['week_start']} {x['avg_kg']}kg" for x in w["weeks"]))
    else:
        lines.append("Weight: not logged recently")
    return "\n".join(lines)


def library() -> str:
    return "\n".join(f"{k}: {v['en']} [{v['muscle']}]" for k, v in EXERCISES.items())


# ---------------------------------------------------------------- proposed changes
def validate_actions(session, user, actions: list[dict]) -> list[dict]:
    """Keep only changes that are safe to apply, with names for display."""
    plan = active_plan(session, user)
    if not plan:
        return []
    day_ids = {d.id: d for d in session.exec(select(PlanDay).where(PlanDay.plan_id == plan.id))}
    exercises = {
        e.id: e for e in session.exec(select(PlanExercise).where(col(PlanExercise.plan_day_id).in_(list(day_ids))))
    }
    clean = []
    for a in actions[: coach.MAX_ACTIONS]:
        kind = a.get("type")
        sets = a.get("sets")
        sets = int(sets) if isinstance(sets, int | float) and 1 <= sets <= 10 else None
        reps = str(a["reps"]).strip()[:20] if a.get("reps") else None
        if kind == "add_exercise":
            day = day_ids.get(a.get("day_id"))
            info = exercise_info(session, user, str(a.get("exercise_key", "")))
            if not day or not info:
                continue
            clean.append(
                {"type": kind, "day_id": day.id, "weekday": day.weekday, "exercise_key": a["exercise_key"],
                 "name_ar": info["ar"], "name_en": info["en"], "sets": sets or 3, "reps": reps or "8-12"}
            )  # fmt: skip
        elif kind in ("remove_exercise", "update_exercise"):
            ex = exercises.get(a.get("plan_exercise_id"))
            if not ex:
                continue
            info = exercise_info(session, user, ex.exercise_key) or {"ar": ex.exercise_key, "en": ex.exercise_key}
            item = {"type": kind, "plan_exercise_id": ex.id, "weekday": day_ids[ex.plan_day_id].weekday,
                    "name_ar": info["ar"], "name_en": info["en"]}  # fmt: skip
            if kind == "update_exercise":
                if sets is None and reps is None:
                    continue
                item |= {"sets": sets or ex.sets, "reps": reps or ex.reps, "old_sets": ex.sets, "old_reps": ex.reps}
            clean.append(item)
    return clean


def apply_actions(session, user, actions: list[dict]) -> int:
    """Apply validated changes; re-checks ownership because the plan may have changed since."""
    applied = 0
    for a in validate_actions(session, user, actions):
        if a["type"] == "add_exercise":
            position = max((e.position for e in day_exercises(session, a["day_id"])), default=-1) + 1
            session.add(
                PlanExercise(
                    plan_day_id=a["day_id"], exercise_key=a["exercise_key"], sets=a["sets"], reps=a["reps"],
                    position=position,
                )
            )  # fmt: skip
        else:
            ex = session.get(PlanExercise, a["plan_exercise_id"])
            if a["type"] == "remove_exercise":
                session.delete(ex)
            else:
                ex.sets, ex.reps = a["sets"], a["reps"]
                session.add(ex)
        session.flush()
        applied += 1
    return applied


# ---------------------------------------------------------------- endpoints
def _used_today(session, user, today: date) -> int:
    return session.exec(
        select(func.count())
        .select_from(CoachMessage)
        .where(CoachMessage.user_id == user.id, CoachMessage.role == "user", CoachMessage.day == today)
    ).one()


def _message_out(m: CoachMessage) -> dict:
    return {
        "id": m.id,
        "role": m.role,
        "content": m.content,
        "actions": json.loads(m.actions) if m.actions else [],
        "applied": m.applied,
        "created_at": m.created_at,
    }


@router.get("")
def get_coach(user: CurrentUser, session: SessionDep, today: date, lang: Literal["ar", "en"] = "ar"):
    messages = session.exec(
        select(CoachMessage)
        .where(CoachMessage.user_id == user.id, CoachMessage.content != "")
        .order_by(col(CoachMessage.id).desc())
        .limit(40)
    ).all()
    weekly = session.get(CoachWeekly, (user.id, week_start(today), lang))
    return {
        "messages": [_message_out(m) for m in reversed(messages)],
        "remaining_today": max(coach.DAILY_LIMIT - _used_today(session, user, today), 0),
        "daily_limit": coach.DAILY_LIMIT,
        "weekly": {"week_start": weekly.week_start, "text": weekly.text} if weekly else None,
    }


@router.post("/chat")
def chat(data: ChatIn, user: CurrentUser, session: SessionDep, llm: LLMDep, oidc: OidcHeader = None):
    if _used_today(session, user, data.today) >= coach.DAILY_LIMIT:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Daily coach limit reached")
    history = session.exec(
        select(CoachMessage)
        .where(CoachMessage.user_id == user.id, CoachMessage.content != "")
        .order_by(col(CoachMessage.id).desc())
        .limit(12)
    ).all()
    messages = [
        {
            "role": "system",
            "content": coach.system_prompt(data.lang, build_context(session, user, data.today), library()),
        }
    ]
    messages += [{"role": m.role, "content": m.content} for m in reversed(history)]
    messages.append({"role": "user", "content": data.message.strip()})
    try:
        reply = llm(coach.gateway_token(oidc), messages, True)
    except coach.CoachUnavailable as e:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Coach is unavailable") from e

    actions = validate_actions(session, user, reply.actions)
    session.add(CoachMessage(user_id=user.id, role="user", content=data.message.strip(), day=data.today))
    answer = CoachMessage(
        user_id=user.id,
        role="assistant",
        content=reply.text or ("" if not actions else reply.summary),
        actions=json.dumps(actions, ensure_ascii=False) if actions else "",
        day=data.today,
    )
    session.add(answer)
    session.commit()
    session.refresh(answer)
    return {
        "message": _message_out(answer),
        "remaining_today": max(coach.DAILY_LIMIT - _used_today(session, user, data.today), 0),
    }


@router.post("/messages/{message_id}/apply")
def apply(message_id: int, user: CurrentUser, session: SessionDep):
    msg = session.get(CoachMessage, message_id)
    if not msg or msg.user_id != user.id or not msg.actions:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not found")
    if msg.applied:
        raise HTTPException(status.HTTP_409_CONFLICT, "Already applied")
    count = apply_actions(session, user, json.loads(msg.actions))
    msg.applied = True
    session.add(msg)
    session.commit()
    return {"applied": count}


@router.delete("/messages", status_code=status.HTTP_204_NO_CONTENT)
def clear_chat(user: CurrentUser, session: SessionDep, today: date):
    """Clear the conversation. Today's questions are blanked, not deleted, so they still count toward the limit."""
    for m in session.exec(select(CoachMessage).where(CoachMessage.user_id == user.id)):
        if m.role == "assistant" or m.day != today:
            session.delete(m)
        else:
            m.content = ""
            session.add(m)
    session.commit()


@router.post("/weekly")
def weekly(data: WeeklyIn, user: CurrentUser, session: SessionDep, llm: LLMDep, oidc: OidcHeader = None):
    """This week's check-in, written once and then served from the database."""
    ws = week_start(data.today)
    existing = session.get(CoachWeekly, (user.id, ws, data.lang))
    if existing:
        return {"week_start": ws, "text": existing.text}
    messages = [
        {"role": "system", "content": coach.system_prompt(data.lang, build_context(session, user, data.today), "")},
        {"role": "user", "content": coach.weekly_prompt(data.lang)},
    ]
    try:
        reply = llm(coach.gateway_token(oidc), messages, False)
    except coach.CoachUnavailable as e:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Coach is unavailable") from e
    session.add(CoachWeekly(user_id=user.id, week_start=ws, lang=data.lang, text=reply.text))
    session.commit()
    return {"week_start": ws, "text": reply.text}
