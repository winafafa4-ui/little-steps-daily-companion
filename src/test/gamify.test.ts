import { describe, expect, it } from "vitest";
import { dailyScore, hasDailyScoreInputs } from "@/lib/gamify";
import { emptyState } from "@/lib/store";

const date = "2026-12-03";

function stateWithHabit(progress: number) {
  const state = emptyState();
  state.habits.push({
    id: "habit-1",
    name: "Walk",
    description: "",
    category: "physical",
    icon: "🚶",
    colorIndex: 1,
    schedule: { type: "daily" },
    target: { type: "check" },
    difficulty: "standard",
    reminder: null,
    startDate: date,
    archived: false,
    stackAfterId: null,
    ifThenPlan: "",
    goalId: null,
    createdAt: 0,
  });
  state.habitLogs["habit-1"] = { [date]: progress };
  return state;
}

describe("daily discipline score", () => {
  it("shows no score when the user has no tracked activity", () => {
    const state = emptyState();

    expect(hasDailyScoreInputs(state, date)).toBe(false);
    expect(dailyScore(state, date)).toBe(0);
  });

  it("uses the full score range when habits are the only tracked activity", () => {
    expect(dailyScore(stateWithHabit(0), date)).toBe(0);
    expect(dailyScore(stateWithHabit(1), date)).toBe(100);
  });

  it("renormalizes weights across only the activity types the user tracks", () => {
    const state = stateWithHabit(1);
    state.tasks.push({
      id: "task-1",
      title: "Read",
      date,
      isTop: true,
      done: false,
      doneAt: null,
      createdAt: 0,
    });

    expect(dailyScore(state, date)).toBe(71);
  });
});