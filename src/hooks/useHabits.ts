import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { MAX_HABITS, STORAGE_KEY_HABITS } from "@/lib/constants";
import type { Habit } from "@/types";

export function useHabits() {
  const [habits, setHabits] = useLocalStorage<Habit[]>(
    STORAGE_KEY_HABITS,
    []
  );

  const addHabit = useCallback(
    (name: string): { success: boolean; error?: string } => {
      const trimmed = name.trim();

      if (!trimmed) {
        return { success: false, error: "습관 이름을 입력해주세요" };
      }

      if (habits.length >= MAX_HABITS) {
        return { success: false, error: "최대 10개까지 등록 가능합니다" };
      }

      const duplicate = habits.some(
        (h) => h.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) {
        return { success: false, error: "이미 등록된 습관입니다" };
      }

      const newHabit: Habit = {
        id: crypto.randomUUID(),
        name: trimmed,
        createdAt: new Date().toISOString(),
      };

      setHabits((prev) => [...prev, newHabit]);
      return { success: true };
    },
    [habits, setHabits]
  );

  const deleteHabit = useCallback(
    (id: string) => {
      setHabits((prev) => prev.filter((h) => h.id !== id));
    },
    [setHabits]
  );

  const canAddMore = habits.length < MAX_HABITS;

  return { habits, addHabit, deleteHabit, canAddMore };
}
