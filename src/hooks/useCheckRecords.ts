import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { STORAGE_KEY_CHECK_RECORDS } from "@/lib/constants";
import { getWeekDates } from "@/lib/date-utils";
import type { CheckRecord } from "@/types";

export function useCheckRecords() {
  const [checkRecords, setCheckRecords] = useLocalStorage<CheckRecord[]>(
    STORAGE_KEY_CHECK_RECORDS,
    []
  );

  const toggleCheck = useCallback(
    (habitId: string, date: string) => {
      setCheckRecords((prev) => {
        const exists = prev.some(
          (r) => r.habitId === habitId && r.date === date
        );
        if (exists) {
          return prev.filter(
            (r) => !(r.habitId === habitId && r.date === date)
          );
        }
        return [...prev, { habitId, date }];
      });
    },
    [setCheckRecords]
  );

  const isChecked = useCallback(
    (habitId: string, date: string) => {
      return checkRecords.some(
        (r) => r.habitId === habitId && r.date === date
      );
    },
    [checkRecords]
  );

  const getMonthlyRate = useCallback(
    (habitId: string, year: number, month: number, elapsedDays: number) => {
      if (elapsedDays <= 0) return 0;

      const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
      const count = checkRecords.filter(
        (r) => r.habitId === habitId && r.date.startsWith(prefix)
      ).length;

      return Math.round((count / elapsedDays) * 100);
    },
    [checkRecords]
  );

  const getWeeklyRate = useCallback(
    (habitId: string, weekStart: string, elapsedDays: number) => {
      if (elapsedDays <= 0) return 0;

      const weekDates = new Set(getWeekDates(weekStart));
      const count = checkRecords.filter(
        (record) => record.habitId === habitId && weekDates.has(record.date)
      ).length;

      return Math.round((count / elapsedDays) * 100);
    },
    [checkRecords]
  );

  const deleteRecordsByHabitId = useCallback(
    (habitId: string) => {
      setCheckRecords((prev) => prev.filter((r) => r.habitId !== habitId));
    },
    [setCheckRecords]
  );

  return {
    checkRecords,
    toggleCheck,
    isChecked,
    getMonthlyRate,
    getWeeklyRate,
    deleteRecordsByHabitId,
  };
}
