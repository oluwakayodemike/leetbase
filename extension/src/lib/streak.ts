const DAY_IN_MS = 24 * 60 * 60 * 1000;

const toUtcDay = (day: string): number => {
  const [year, month, date] = day.split("-").map(Number);
  return Date.UTC(year, month - 1, date);
};

const isConsecutiveDay = (previousDay: string, currentDay: string): boolean => {
  return toUtcDay(currentDay) - toUtcDay(previousDay) === DAY_IN_MS;
};

export function calculateStreaksFromSolvedDays(
  solvedDays: string[]
): { currentStreak: number; longestStreak: number } {
  const normalizedDays = [...new Set(solvedDays)].sort();

  if (normalizedDays.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  let runningStreak = 1;
  let longestStreak = 1;

  for (let i = 1; i < normalizedDays.length; i++) {
    if (isConsecutiveDay(normalizedDays[i - 1], normalizedDays[i])) {
      runningStreak++;
    } else {
      runningStreak = 1;
    }

    if (runningStreak > longestStreak) {
      longestStreak = runningStreak;
    }
  }

  let currentStreak = 1;
  for (let i = normalizedDays.length - 1; i > 0; i--) {
    if (isConsecutiveDay(normalizedDays[i - 1], normalizedDays[i])) {
      currentStreak++;
    } else {
      break;
    }
  }

  return { currentStreak, longestStreak };
}
