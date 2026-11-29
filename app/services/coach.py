"""AI personal trainer: talks to a language model through Vercel AI Gateway.

The model sees a compact summary of the user's own data (profile, targets, plan,
recent workouts, muscles, nutrition, weight) and can *propose* plan changes through
a tool. Proposals are validated here and only applied when the user taps Apply.
"""

import json
import os
from dataclasses import dataclass, field

import httpx

GATEWAY_URL = "https://ai-gateway.vercel.sh/v1/chat/completions"
# First model that answers wins. Override with COACH_MODELS="provider/model,provider/model".
DEFAULT_MODELS = "anthropic/claude-haiku-5.5"
DAILY_LIMIT = int(os.getenv("COACH_DAILY_LIMIT", "20"))
MAX_ACTIONS = 8


class CoachUnavailable(Exception):
    """No model could answer (no credentials, no credits, provider down)."""


@dataclass
class LLMReply:
    text: str
    actions: list[dict] = field(default_factory=list)
    summary: str = ""


PLAN_TOOL = {
    "type": "function",
    "function": {
        "name": "propose_plan_changes",
        "description": (
            "Propose changes to the user's workout plan. The user reviews them and taps Apply; "
            "nothing changes until then. Use exact ids and exercise keys from the context."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "summary": {"type": "string", "description": "One short sentence, in the user's language."},
                "actions": {
                    "type": "array",
                    "maxItems": MAX_ACTIONS,
                    "items": {
                        "type": "object",
                        "properties": {
                            "type": {"type": "string", "enum": ["add_exercise", "remove_exercise", "update_exercise"]},
                            "day_id": {"type": "integer", "description": "For add_exercise."},
                            "exercise_key": {"type": "string", "description": "For add_exercise."},
                            "plan_exercise_id": {"type": "integer", "description": "For remove/update."},
                            "sets": {"type": "integer", "minimum": 1, "maximum": 10},
                            "reps": {"type": "string", "description": 'e.g. "8-12", "5", "30-45s"'},
                        },
                        "required": ["type"],
                    },
                },
            },
            "required": ["summary", "actions"],
        },
    },
}


def system_prompt(lang: str, context: str, library: str) -> str:
    language = "Arabic (simple Gulf/Levant gym Arabic)" if lang == "ar" else "English"
    return f"""You are FitPlan Coach, a friendly, direct personal trainer inside a gym app.

Rules:
- Reply in {language}. Always write numbers with Western digits (0-9).
- Be concise: at most about 120 words unless the user asks for detail.
  Plain text, short lines, no markdown tables or headers.
- Base advice on the user's data below.
  Cite their numbers when it helps ("your chest got 16 sets this week").
- Training guidance: about 10-20 hard sets per muscle per week, progressive overload,
  protein in the user's target range.
- When the user asks for a plan change, or you recommend one, call propose_plan_changes with exact ids and exercise keys
  from the data. Never say a change is done: the user must tap Apply. Prefer 1-4 focused changes.
- Safety: you are not a doctor. For pain, injury, dizziness, chest pain or medical conditions, say to stop and see a
  professional, and don't program around a possible injury. Never suggest eating below the user's calorie target floor,
  drugs, or extreme dieting.
- If something isn't in the data, say so instead of guessing.

USER DATA
{context}

EXERCISE LIBRARY (key: name [group])
{library}"""


def weekly_prompt(lang: str) -> str:
    language = "Arabic" if lang == "ar" else "English"
    return (
        f"Write my weekly check-in in {language}, Western digits only, plain text, max about 110 words, "
        "in three short parts with these exact labels on their own lines"
        + (
            ': "شو تحسّن", "شو ناقص", "هدف الأسبوع الجاي". '
            if lang == "ar"
            else ': "What improved", "What\'s missing", "Next week\'s goal". '
        )
        + "Use my numbers. If there is little data, say what to log so next week's check-in is useful."
    )


def gateway_token(request_header: str | None) -> str | None:
    """On Vercel the OIDC token arrives per request; elsewhere use an API key or a pulled token."""
    return request_header or os.getenv("AI_GATEWAY_API_KEY") or os.getenv("VERCEL_OIDC_TOKEN")


def models() -> list[str]:
    return [m.strip() for m in os.getenv("COACH_MODELS", DEFAULT_MODELS).split(",") if m.strip()]


def call_gateway(token: str | None, messages: list[dict], tools: bool = True, max_tokens: int = 700) -> LLMReply:
    """Ask the first model that answers. Raises CoachUnavailable if none can."""
    if not token:
        raise CoachUnavailable("no credentials")
    last_error = ""
    for model in models():
        body: dict = {"model": model, "messages": messages, "max_tokens": max_tokens, "temperature": 0.4}
        if tools:
            body["tools"] = [PLAN_TOOL]
        try:
            res = httpx.post(GATEWAY_URL, json=body, headers={"Authorization": f"Bearer {token}"}, timeout=45)
        except httpx.HTTPError as e:
            last_error = str(e)
            continue
        if res.status_code != 200:
            last_error = f"{model}: {res.status_code}"
            continue
        return parse_reply(res.json())
    raise CoachUnavailable(last_error)


def parse_reply(data: dict) -> LLMReply:
    message = (data.get("choices") or [{}])[0].get("message") or {}
    text = (message.get("content") or "").strip()
    actions: list[dict] = []
    summary = ""
    for call in message.get("tool_calls") or []:
        fn = call.get("function") or {}
        if fn.get("name") != "propose_plan_changes":
            continue
        try:
            args = json.loads(fn.get("arguments") or "{}")
        except json.JSONDecodeError:
            continue
        summary = str(args.get("summary") or "")[:300]
        actions += [a for a in args.get("actions") or [] if isinstance(a, dict)]
    return LLMReply(text=text or summary, actions=actions[:MAX_ACTIONS], summary=summary)
