import { useCallback, useState } from "react";
import { STORAGE_KEY_VIEW_MODE } from "@/lib/constants";
import {
  getNextWeekStart,
  getPrevWeekStart,
  getWeekStart,
} from "@/lib/date-utils";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { PeriodNavigator } from "./PeriodNavigator";
import { TrackerGrid } from "./TrackerGrid";
import type { Habit, MonthYear, ViewMode } from "@/types";

interface HabitTrackerProps {
  habits: Habit[];
  isChecked: (habitId: string, date: string) => boolean;
  getMonthlyRate: (
    habitId: string,
    year: number,
    month: number,
    elapsedDays: number
  ) => number;
  getWeeklyRate: (habitId: string, weekStart: string, elapsedDays: number) => number;
  onToggleCheck: (habitId: string, date: string) => void;
  onDeleteHabit: (id: string) => void;
}

export function HabitTracker({
  habits,
  isChecked,
  getMonthlyRate,
  getWeeklyRate,
  onToggleCheck,
  onDeleteHabit,
}: HabitTrackerProps) {
  const now = new Date();
  const [viewMode, setViewMode] = useLocalStorage<ViewMode>(
    STORAGE_KEY_VIEW_MODE,
    "weekly"
  );
  const [weekStart, setWeekStart] = useState<string>(getWeekStart());
  const [monthYear, setMonthYear] = useState<MonthYear>({
    year: now.getFullYear(),
    month: now.getMonth(),
  });

  const handleViewModeChange = useCallback(
    (mode: ViewMode) => {
      if (mode === viewMode) return;

      if (mode === "monthly") {
        const mondayDate = new Date(weekStart + "T00:00:00");
        setMonthYear({
          year: mondayDate.getFullYear(),
          month: mondayDate.getMonth(),
        });
      } else {
        setWeekStart(getWeekStart());
      }

      setViewMode(mode);
    },
    [viewMode, weekStart, setViewMode, setWeekStart]
  );

  const handlePrev = useCallback(() => {
    if (viewMode === "weekly") {
      setWeekStart((prev) => getPrevWeekStart(prev));
      return;
    }

    setMonthYear((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { ...prev, month: prev.month - 1 };
    });
  }, [viewMode, setWeekStart]);

  const handleNext = useCallback(() => {
    if (viewMode === "weekly") {
      setWeekStart((prev) => getNextWeekStart(prev));
      return;
    }

    setMonthYear((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { ...prev, month: prev.month + 1 };
    });
  }, [viewMode, setWeekStart]);

  return (
    <section className="space-y-3 rounded-2xl border border-border/40 bg-card px-2 py-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12),0_2px_8px_-3px_rgba(0,0,0,0.04)] md:px-5 md:py-4">
      <PeriodNavigator
        viewMode={viewMode}
        monthYear={monthYear}
        weekStart={weekStart}
        onPrev={handlePrev}
        onNext={handleNext}
        onViewModeChange={handleViewModeChange}
      />

      <TrackerGrid
        habits={habits}
        viewMode={viewMode}
        monthYear={monthYear}
        weekStart={weekStart}
        isChecked={isChecked}
        getMonthlyRate={getMonthlyRate}
        getWeeklyRate={getWeeklyRate}
        onToggleCheck={onToggleCheck}
        onDeleteHabit={onDeleteHabit}
      />
    </section>
  );
}
