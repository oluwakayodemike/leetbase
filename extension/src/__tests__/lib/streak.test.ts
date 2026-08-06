import { describe, expect, it } from "vitest";

import { calculateStreaksFromSolvedDays } from "~/lib/streak";

describe("calculateStreaksFromSolvedDays", () => {
  it("should return zeros for empty input", () => {
    expect(calculateStreaksFromSolvedDays([])).toEqual({
      currentStreak: 0,
      longestStreak: 0,
    });
  });

  it("should calculate full streak for consecutive solved days", () => {
    const solvedDays = ["2026-07-01", "2026-07-02", "2026-07-03", "2026-07-04"];
    const referenceDate = new Date(2026, 6, 4);

    expect(calculateStreaksFromSolvedDays(solvedDays, referenceDate)).toEqual({
      currentStreak: 4,
      longestStreak: 4,
    });
  });

  it("should reset current streak after a gap while keeping longest streak", () => {
    const solvedDays = ["2026-07-01", "2026-07-02", "2026-07-04"];
    const referenceDate = new Date(2026, 6, 4);

    expect(calculateStreaksFromSolvedDays(solvedDays, referenceDate)).toEqual({
      currentStreak: 1,
      longestStreak: 2,
    });
  });

  it("should ignore duplicate dates", () => {
    const solvedDays = ["2026-07-10", "2026-07-10", "2026-07-11", "2026-07-11"];
    const referenceDate = new Date(2026, 6, 11);

    expect(calculateStreaksFromSolvedDays(solvedDays, referenceDate)).toEqual({
      currentStreak: 2,
      longestStreak: 2,
    });
  });

  it("should handle unsorted input with multiple runs", () => {
    const solvedDays = [
      "2026-07-08",
      "2026-07-01",
      "2026-07-03",
      "2026-07-02",
      "2026-07-07",
    ];
    const referenceDate = new Date(2026, 6, 8);

    expect(calculateStreaksFromSolvedDays(solvedDays, referenceDate)).toEqual({
      currentStreak: 2,
      longestStreak: 3,
    });
  });

  it("should count streak as active when last solved day was yesterday", () => {
    const solvedDays = ["2026-07-01", "2026-07-02", "2026-07-03"];
    // last solve july 3, today july 4
    const referenceDate = new Date(2026, 6, 4);

    expect(calculateStreaksFromSolvedDays(solvedDays, referenceDate)).toEqual({
      currentStreak: 3,
      longestStreak: 3,
    });
  });

  it("should reset current streak when last solved day was 2+ days ago", () => {
    const solvedDays = ["2026-07-01", "2026-07-02", "2026-07-03"];
    // 3 days since last solve, streak is dead
    const referenceDate = new Date(2026, 6, 6);

    expect(calculateStreaksFromSolvedDays(solvedDays, referenceDate)).toEqual({
      currentStreak: 0,
      longestStreak: 3,
    });
  });
});
