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

    expect(calculateStreaksFromSolvedDays(solvedDays)).toEqual({
      currentStreak: 4,
      longestStreak: 4,
    });
  });

  it("should reset current streak after a gap while keeping longest streak", () => {
    const solvedDays = ["2026-07-01", "2026-07-02", "2026-07-04"];

    expect(calculateStreaksFromSolvedDays(solvedDays)).toEqual({
      currentStreak: 1,
      longestStreak: 2,
    });
  });

  it("should ignore duplicate dates", () => {
    const solvedDays = ["2026-07-10", "2026-07-10", "2026-07-11", "2026-07-11"];

    expect(calculateStreaksFromSolvedDays(solvedDays)).toEqual({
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

    expect(calculateStreaksFromSolvedDays(solvedDays)).toEqual({
      currentStreak: 2,
      longestStreak: 3,
    });
  });
});
