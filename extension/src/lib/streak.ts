const DAY_IN_MS = 24 * 60 * 60 * 1000;

const toUtcDay = (day: string): number => {
  const [year, month, date] = day.split("-").map(Number);
  return Date.UTC(year, month - 1, date);
};

const isConsecutiveDay = (previousDay: string, currentDay: string): boolean => {
  return toUtcDay(currentDay) - toUtcDay(previousDay) === DAY_IN_MS;
};

// uses local browser timezone (not UTC)
// a submission counts for the calendar day when it occurred in the user's local time.
const toLocalDayKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const hasActiveCurrentStreak = (lastSolvedDay: string, referenceDate: Date): boolean => {
  const todayKey = toLocalDayKey(referenceDate);
  if (lastSolvedDay === todayKey) {
    return true;
  }

  // step back a calendar day instead of subtracting 24h, so DST days don't break it
  const yesterday = new Date(referenceDate);
  yesterday.setDate(yesterday.getDate() - 1);
  return lastSolvedDay === toLocalDayKey(yesterday);
};

export function calculateStreaksFromSolvedDays(
  solvedDays: string[],
  referenceDate: Date = new Date()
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

  // days are sorted, so runningStreak is already the run ending on the last day
  const lastSolvedDay = normalizedDays[normalizedDays.length - 1];
  const currentStreak = hasActiveCurrentStreak(lastSolvedDay, referenceDate) ? runningStreak : 0;

  return { currentStreak, longestStreak };
}
