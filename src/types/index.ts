export interface Habit {
  id: string;
  name: string;
  createdAt: string;
}

export interface CheckRecord {
  habitId: string;
  date: string; // "YYYY-MM-DD"
}

export type ViewMode = "weekly" | "monthly";

export interface WeekRange {
  start: string; // "YYYY-MM-DD" (Monday)
  end: string; // "YYYY-MM-DD" (Sunday)
}

export interface MonthYear {
  year: number;
  month: number; // 0-indexed (0 = January)
}

export interface DashboardStats {
  avgComplete: number;
  avgIncomplete: number;
  longestStreak: number;
  currentStreak: number;
}
