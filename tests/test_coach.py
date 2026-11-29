"""AI coach. The model is replaced by a fake, so these tests never call the network."""

import json
from datetime import date

import pytest

from app.main import app
from app.routers.coach import get_llm
from app.services import coach

TODAY = date(2026, 11, 25)
PROFILE = {"sex": "male", "age": 25, "height_cm": 178, "weight_kg": 80, "activity_level": "moderate", "goal": "cut"}


class FakeLLM:
    def __init__(self, reply: coach.LLMReply | None = None, fail: bool = False):
        self.reply = reply or coach.LLMReply(text="Keep going!")
        self.fail = fail
        self.calls: list[dict] = []

    def __call__(self, token, messages, tools):
        self.calls.append({"token": token, "messages": messages, "tools": tools})
        if self.fail:
            raise coach.CoachUnavailable("no credits")
        return self.reply


@pytest.fixture
def fake():
    llm = FakeLLM()
    app.dependency_overrides[get_llm] = lambda: llm
    yield llm
    app.dependency_overrides.pop(get_llm, None)


@pytest.fixture
def planned(client, auth):
    client.put("/api/profile", json=PROFILE, headers=auth)
    client.post("/api/workouts/plan", json={"weekdays": [0, 2, 4]}, headers=auth)
    return client.get("/api/workouts/plan", headers=auth).json()


def chat(client, auth, text="hi", lang="ar"):
    return client.post("/api/coach/chat", json={"message": text, "today": str(TODAY), "lang": lang}, headers=auth)


# ---------------------------------------------------------------- parsing the model's answer
def test_parse_reply_reads_text_and_tool_call():
    data = {
        "choices": [
            {
                "message": {
                    "content": "Add some biceps work.",
                    "tool_calls": [
                        {
                            "function": {
                                "name": "propose_plan_changes",
                                "arguments": json.dumps(
                                    {"summary": "More biceps", "actions": [{"type": "add_exercise", "day_id": 1}]}
                                ),
                            }
                        }
                    ],
                }
            }
        ]
    }
    reply = coach.parse_reply(data)
    assert reply.text == "Add some biceps work."
    assert reply.summary == "More biceps" and reply.actions == [{"type": "add_exercise", "day_id": 1}]


def test_parse_reply_survives_bad_tool_json():
    data = {
        "choices": [
            {
                "message": {
                    "content": None,
                    "tool_calls": [{"function": {"name": "propose_plan_changes", "arguments": "{oops"}}],
                }
            }
        ]
    }
    assert coach.parse_reply(data).text == "" and coach.parse_reply(data).actions == []


def test_no_token_means_unavailable(monkeypatch):
    monkeypatch.delenv("AI_GATEWAY_API_KEY", raising=False)
    monkeypatch.delenv("VERCEL_OIDC_TOKEN", raising=False)
    assert coach.gateway_token(None) is None
    with pytest.raises(coach.CoachUnavailable):
        coach.call_gateway(None, [])


def test_request_header_token_wins(monkeypatch):
    monkeypatch.setenv("AI_GATEWAY_API_KEY", "key")
    assert coach.gateway_token("oidc") == "oidc"
    assert coach.gateway_token(None) == "key"


# ---------------------------------------------------------------- chat
def test_chat_sends_the_users_data_and_saves_both_messages(client, auth, fake, planned):
    res = chat(client, auth, "How is my week?")
    assert res.status_code == 200
    body = res.json()
    assert body["message"]["role"] == "assistant" and body["message"]["content"] == "Keep going!"
    assert body["remaining_today"] == coach.DAILY_LIMIT - 1

    system = fake.calls[0]["messages"][0]["content"]
    first_day = planned["days"][0]
    assert f"day_id {first_day['id']}" in system  # the plan with ids
    assert "Targets:" in system and "Sets per muscle this week" in system
    assert "bench_press: Barbell Bench Press [chest]" in system  # the exercise library
    assert "Arabic" in system
    assert fake.calls[0]["messages"][-1] == {"role": "user", "content": "How is my week?"}

    history = client.get(f"/api/coach?today={TODAY}", headers=auth).json()["messages"]
    assert [m["role"] for m in history] == ["user", "assistant"]


def test_chat_includes_recent_history(client, auth, fake, planned):
    chat(client, auth, "first")
    chat(client, auth, "second")
    roles = [m["role"] for m in fake.calls[1]["messages"]]
    assert roles == ["system", "user", "assistant", "user"]


def test_unavailable_model_returns_503_and_saves_nothing(client, auth, planned):
    llm = FakeLLM(fail=True)
    app.dependency_overrides[get_llm] = lambda: llm
    try:
        assert chat(client, auth).status_code == 503
        assert client.get(f"/api/coach?today={TODAY}", headers=auth).json()["messages"] == []
    finally:
        app.dependency_overrides.pop(get_llm, None)


def test_daily_limit(client, auth, fake, planned, monkeypatch):
    monkeypatch.setattr(coach, "DAILY_LIMIT", 2)
    assert chat(client, auth).status_code == 200
    assert chat(client, auth).status_code == 200
    assert chat(client, auth).status_code == 429


def test_clearing_chat_keeps_todays_count(client, auth, fake, planned, monkeypatch):
    monkeypatch.setattr(coach, "DAILY_LIMIT", 2)
    chat(client, auth)
    assert client.delete(f"/api/coach/messages?today={TODAY}", headers=auth).status_code == 204
    state = client.get(f"/api/coach?today={TODAY}", headers=auth).json()
    assert state["messages"] == [] and state["remaining_today"] == 1


# ---------------------------------------------------------------- proposed plan changes
def test_proposed_changes_are_validated_and_applied(client, auth, fake, planned):
    day = planned["days"][0]
    first, second = day["exercises"][0], day["exercises"][1]
    fake.reply = coach.LLMReply(
        text="Here's a tweak.",
        actions=[
            {"type": "add_exercise", "day_id": day["id"], "exercise_key": "hammer_curl", "sets": 3, "reps": "10-12"},
            {"type": "update_exercise", "plan_exercise_id": first["id"], "sets": 4},
            {"type": "remove_exercise", "plan_exercise_id": second["id"]},
            {"type": "add_exercise", "day_id": day["id"], "exercise_key": "made_up_lift"},  # unknown: dropped
            {"type": "add_exercise", "day_id": 999999, "exercise_key": "squat"},  # not their day: dropped
            {"type": "remove_exercise", "plan_exercise_id": 999999},  # dropped
            {"type": "update_exercise", "plan_exercise_id": first["id"]},  # nothing to change: dropped
        ],
    )
    msg = chat(client, auth, "add biceps").json()["message"]
    assert [a["type"] for a in msg["actions"]] == ["add_exercise", "update_exercise", "remove_exercise"]
    assert msg["actions"][0]["name_ar"] and msg["actions"][1]["old_sets"] == first["sets"]

    plan_before = client.get("/api/workouts/plan", headers=auth).json()
    assert plan_before == planned  # nothing changes until Apply

    assert client.post(f"/api/coach/messages/{msg['id']}/apply", headers=auth).json() == {"applied": 3}
    new_day = next(d for d in client.get("/api/workouts/plan", headers=auth).json()["days"] if d["id"] == day["id"])
    assert new_day["exercises"][-1]["exercise_key"] == "hammer_curl"
    assert second["id"] not in [e["id"] for e in new_day["exercises"]]
    assert next(e for e in new_day["exercises"] if e["id"] == first["id"])["sets"] == 4

    assert client.post(f"/api/coach/messages/{msg['id']}/apply", headers=auth).status_code == 409


def test_cannot_apply_someone_elses_message(client, auth, other_auth, fake, planned):
    day = planned["days"][0]
    fake.reply = coach.LLMReply(
        text="ok", actions=[{"type": "add_exercise", "day_id": day["id"], "exercise_key": "squat"}]
    )
    msg = chat(client, auth).json()["message"]
    assert client.post(f"/api/coach/messages/{msg['id']}/apply", headers=other_auth).status_code == 404


def test_other_users_ids_are_never_proposed(client, auth, other_auth, fake, planned):
    client.post("/api/workouts/plan", json={"weekdays": [1, 3]}, headers=other_auth)
    other_day = client.get("/api/workouts/plan", headers=other_auth).json()["days"][0]
    fake.reply = coach.LLMReply(
        text="ok",
        actions=[
            {"type": "add_exercise", "day_id": other_day["id"], "exercise_key": "squat"},
            {"type": "remove_exercise", "plan_exercise_id": other_day["exercises"][0]["id"]},
        ],
    )
    assert chat(client, auth).json()["message"]["actions"] == []


# ---------------------------------------------------------------- weekly check-in
def test_weekly_is_written_once_per_week_and_language(client, auth, fake, planned):
    fake.reply = coach.LLMReply(text="What improved\n...")
    first = client.post("/api/coach/weekly", json={"today": str(TODAY), "lang": "ar"}, headers=auth).json()
    again = client.post("/api/coach/weekly", json={"today": "2026-11-27", "lang": "ar"}, headers=auth).json()
    assert first == again and first["week_start"] == "2026-11-23"
    assert len(fake.calls) == 1 and fake.calls[0]["tools"] is False
    client.post("/api/coach/weekly", json={"today": str(TODAY), "lang": "en"}, headers=auth)
    assert len(fake.calls) == 2
    assert (
        client.get(f"/api/coach?today={TODAY}&lang=ar", headers=auth).json()["weekly"]["text"] == "What improved\n..."
    )


def test_coach_works_without_profile_or_plan(client, auth, fake):
    assert chat(client, auth).status_code == 200
    system = fake.calls[0]["messages"][0]["content"]
    assert "Profile: not filled in yet" in system and "Workout plan: none yet" in system
