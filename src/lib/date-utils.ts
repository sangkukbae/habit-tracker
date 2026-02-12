import {
  addDays,
  addWeeks,
  differenceInCalendarDays,
  format,
  getDay,
  getDaysInMonth as fnsGetDaysInMonth,
  isToday as fnsIsToday,
  startOfDay,
  startOfWeek,
} from "date-fns";

export function getDaysInMonth(year: number, month: number): number {
  return fnsGetDaysInMonth(new Date(year, month));
}

export function getMonthDates(year: number, month: number): string[] {
  const days = getDaysInMonth(year, month);
  return Array.from({ length: days }, (_, i) => formatDate(year, month, i + 1));
}

export function isToday(dateStr: string): boolean {
  return fnsIsToday(new Date(dateStr + "T00:00:00"));
}

export function isFutureDate(dateStr: string): boolean {
  const date = startOfDay(new Date(dateStr + "T00:00:00"));
  const today = startOfDay(new Date());
  return date > today;
}

export function formatDate(year: number, month: number, day: number): string {
  return format(new Date(year, month, day), "yyyy-MM-dd");
}

export function getElapsedDays(year: number, month: number): number {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  if (year > currentYear || (year === currentYear && month > currentMonth)) {
    return 0; // future month
  }

  if (year === currentYear && month === currentMonth) {
    return now.getDate(); // current month: today's date
  }

  return getDaysInMonth(year, month); // past month: total days
}

export function getWeekStart(date: Date = new Date()): string {
  const monday = startOfWeek(date, { weekStartsOn: 1 });
  return format(monday, "yyyy-MM-dd");
}

export function getWeekEnd(weekStartStr: string): string {
  const weekStart = new Date(weekStartStr + "T00:00:00");
  return format(addDays(weekStart, 6), "yyyy-MM-dd");
}

export function getWeekDates(weekStartStr: string): string[] {
  const weekStart = new Date(weekStartStr + "T00:00:00");
  return Array.from({ length: 7 }, (_, index) =>
    format(addDays(weekStart, index), "yyyy-MM-dd")
  );
}

export function getPrevWeekStart(weekStartStr: string): string {
  const weekStart = new Date(weekStartStr + "T00:00:00");
  return format(addWeeks(weekStart, -1), "yyyy-MM-dd");
}

export function getNextWeekStart(weekStartStr: string): string {
  const weekStart = new Date(weekStartStr + "T00:00:00");
  return format(addWeeks(weekStart, 1), "yyyy-MM-dd");
}

export function getWeekElapsedDays(weekStartStr: string): number {
  const weekStart = startOfDay(new Date(weekStartStr + "T00:00:00"));
  const weekEnd = startOfDay(addDays(weekStart, 6));
  const today = startOfDay(new Date());

  if (weekStart > today) {
    return 0;
  }

  if (weekEnd < today) {
    return 7;
  }

  return Math.min(7, differenceInCalendarDays(today, weekStart) + 1);
}

export function formatWeekRange(weekStartStr: string): string {
  const weekStart = new Date(weekStartStr + "T00:00:00");
  const weekEnd = addDays(weekStart, 6);
  return `${format(weekStart, "M월 d일")} - ${format(weekEnd, "M월 d일")}`;
}

export function getDayOfWeekLabel(dateStr: string): string {
  const labels = ["일", "월", "화", "수", "목", "금", "토"];
  const day = getDay(new Date(dateStr + "T00:00:00"));
  return labels[day];
}
