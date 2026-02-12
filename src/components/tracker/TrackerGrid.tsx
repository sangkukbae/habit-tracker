import { TrackerRow } from "./TrackerRow";
import {
  getDayOfWeekLabel,
  getElapsedDays,
  getMonthDates,
  getWeekDates,
  getWeekElapsedDays,
  isToday,
} from "@/lib/date-utils";
import type { Habit, MonthYear, ViewMode } from "@/types";
import { cn } from "@/lib/utils";

interface TrackerGridProps {
  habits: Habit[];
  viewMode: ViewMode;
  monthYear: MonthYear;
  weekStart: string;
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

export function TrackerGrid({
  habits,
  viewMode,
  monthYear,
  weekStart,
  isChecked,
  getMonthlyRate,
  getWeeklyRate,
  onToggleCheck,
  onDeleteHabit,
}: TrackerGridProps) {
  const { year, month } = monthYear;
  const monthlyDates = getMonthDates(year, month);
  const weeklyDates = getWeekDates(weekStart);

  const dates = viewMode === "weekly" ? weeklyDates : monthlyDates;
  const elapsedDays =
    viewMode === "weekly"
      ? getWeekElapsedDays(weekStart)
      : getElapsedDays(year, month);

  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/50 py-16 text-center">
        <p className="text-sm text-muted-foreground/70">습관을 추가해서 트래킹을 시작하세요</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table
        className={cn(
          "w-max min-w-full border-separate border-spacing-0"
        )}
      >
        <thead>
          <tr>
            <th className="sticky left-0 z-20 bg-card px-1.5 pb-1.5 text-left md:px-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">습관</span>
            </th>

            {dates.map((date) => {
              const day = parseInt(date.split("-")[2], 10);
              const today = isToday(date);

              return (
                <th key={date} className="px-0.5 pb-1.5">
                  <span
                    className={cn(
                      "flex w-7 items-center justify-center rounded-lg text-xs md:w-9",
                      viewMode === "weekly"
                        ? "h-8 flex-col gap-0 md:h-9"
                        : "h-6 font-normal",
                      today
                        ? "bg-primary text-primary-foreground font-bold shadow-sm"
                        : "text-muted-foreground/70"
                    )}
                  >
                    {viewMode === "weekly" ? (
                      <>
                        <span className="text-[10px] leading-tight">{getDayOfWeekLabel(date)}</span>
                        <span className="text-[11px] font-semibold leading-tight">{day}</span>
                      </>
                    ) : (
                      <span>{day}</span>
                    )}
                  </span>
                </th>
              );
            })}

            <th className="sticky right-0 z-20 bg-card pl-2 pr-1.5 pb-1.5 text-left md:pl-3 md:pr-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">달성률</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {habits.map((habit) => {
            const rate =
              viewMode === "weekly"
                ? getWeeklyRate(habit.id, weekStart, elapsedDays)
                : getMonthlyRate(habit.id, year, month, elapsedDays);

            return (
              <TrackerRow
                key={habit.id}
                habit={habit}
                dates={dates}
                isChecked={(date) => isChecked(habit.id, date)}
                onToggleCheck={(date) => onToggleCheck(habit.id, date)}
                onDelete={() => onDeleteHabit(habit.id)}
                rate={rate}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
