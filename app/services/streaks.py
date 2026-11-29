"""Gym streaks, like Snapchat streaks but about going to the gym.

A streak stays alive as long as you never take more than MAX_REST_DAYS rest days in a
row, so a normal Mon/Wed/Fri routine keeps it going while skipping a week breaks it.
A friend streak is the part of the time where both of you have been on a streak.
Its number is days, like Snapchat.
"""

from dataclasses import dataclass
from datetime import date

MAX_REST_DAYS = 2  # Fri -> Mon (Sat and Sun off) still counts


@dataclass(frozen=True)
class Run:
    start: date
    last: date  # last workout

    def days(self, today: date) -> int:
        return (today - self.start).days + 1

    def trained_today(self, today: date) -> bool:
        return self.last == today

    def at_risk(self, today: date) -> bool:
        """True on the last day the streak can be saved: no workout today means it ends tonight."""
        return (today - self.last).days == MAX_REST_DAYS + 1


def current_run(workout_days: set[date], today: date) -> Run | None:
    """The streak that is still alive today, or None."""
    past = sorted((d for d in workout_days if d <= today), reverse=True)
    if not past or (today - past[0]).days > MAX_REST_DAYS + 1:
        return None
    start = last = past[0]
    for d in past[1:]:
        if (start - d).days > MAX_REST_DAYS + 1:
            break
        start = d
    return Run(start=start, last=last)


def best_run_days(workout_days: set[date]) -> int:
    """Longest streak ever, in days (from the first to the last workout of the run)."""
    days = sorted(workout_days)
    if not days:
        return 0
    best, start = 1, days[0]
    for prev, d in zip(days, days[1:], strict=False):
        if (d - prev).days > MAX_REST_DAYS + 1:
            start = d
        best = max(best, (d - start).days + 1)
    return best


def friend_streak(mine: Run | None, theirs: Run | None, today: date) -> int:
    """Days both of you have been on a streak. 0 when either streak is broken."""
    if not mine or not theirs:
        return 0
    return (today - max(mine.start, theirs.start)).days + 1
