import { useMemo } from "react";
import { addDays, format, startOfDay, subDays } from "date-fns";
import { getElapsedDays } from "@/lib/date-utils";
import type { CheckRecord, DashboardStats, Habit } from "@/types";

const DATE_FORMAT = "yyyy-MM-dd";

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function findEarliestDate(checkRecords: CheckRecord[], habitIds: Set<string>): string | null {
  let earliest: string | null = null;

  for (const record of checkRecords) {
    if (!habitIds.has(record.habitId)) continue;
    if (earliest === null || record.date < earliest) {
      earliest = record.date;
    }
  }

  return earliest;
}

export function useDashboardStats(
  habits: Habit[],
  checkRecords: CheckRecord[]
): DashboardStats {
  return useMemo(() => {
    if (habits.length === 0) {
      return {
        avgComplete: 0,
        avgIncomplete: 0,
        longestStreak: 0,
        currentStreak: 0,
      };
    }

    const now = new Date();
    const today = startOfDay(now);
    const todayStr = format(today, DATE_FORMAT);
    const year = now.getFullYear();
    const month = now.getMonth();
    const elapsedDays = getElapsedDays(year, month);
    const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}`;
    const habitIds = new Set(habits.map((habit) => habit.id));

    const checkedCountInMonth = checkRecords.filter(
      (record) =>
        habitIds.has(record.habitId) && record.date.startsWith(monthPrefix)
    ).length;

    const avgComplete =
      elapsedDays === 0 ? 0 : round1(checkedCountInMonth / elapsedDays);

    const avgIncomplete =
      habits.length === 0 ? 0 : round1(Math.max(0, habits.length - avgComplete));

    const checkSet = new Set(
      checkRecords
        .filter((record) => habitIds.has(record.habitId))
        .map((record) => `${record.habitId}:${record.date}`)
    );

    const isAllHabitsCompleted = (date: string): boolean => {
      return habits.every((habit) => checkSet.has(`${habit.id}:${date}`));
    };

    const earliestStr = findEarliestDate(checkRecords, habitIds);
    const earliestDate = earliestStr
      ? startOfDay(new Date(`${earliestStr}T00:00:00`))
      : null;

    let longestStreak = 0;
    if (earliestDate) {
      let cursor = earliestDate;
      let running = 0;

      while (cursor <= today) {
        const cursorStr = format(cursor, DATE_FORMAT);
        if (isAllHabitsCompleted(cursorStr)) {
          running += 1;
          if (running > longestStreak) {
            longestStreak = running;
          }
        } else {
          running = 0;
        }
        cursor = addDays(cursor, 1);
      }
    }

    let currentStreak = 0;
    if (earliestDate) {
      let cursor = isAllHabitsCompleted(todayStr) ? today : subDays(today, 1);

      while (cursor >= earliestDate) {
        const cursorStr = format(cursor, DATE_FORMAT);
        if (!isAllHabitsCompleted(cursorStr)) break;
        currentStreak += 1;
        cursor = subDays(cursor, 1);
      }
    }

    return {
      avgComplete,
      avgIncomplete,
      longestStreak,
      currentStreak,
    };
  }, [habits, checkRecords]);
}
