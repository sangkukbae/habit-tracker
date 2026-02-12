import { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { HabitForm } from "@/components/habit/HabitForm";
import { HabitDeleteDialog } from "@/components/habit/HabitDeleteDialog";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { HabitTracker } from "@/components/tracker/HabitTracker";
import { useHabits } from "@/hooks/useHabits";
import { useCheckRecords } from "@/hooks/useCheckRecords";
import { useDashboardStats } from "@/hooks/useDashboardStats";
import { MAX_HABITS } from "@/lib/constants";
import type { Habit } from "@/types";

function App() {
  const { habits, addHabit, deleteHabit, canAddMore } = useHabits();
  const {
    checkRecords,
    toggleCheck,
    isChecked,
    getMonthlyRate,
    getWeeklyRate,
    deleteRecordsByHabitId,
  } = useCheckRecords();
  const dashboardStats = useDashboardStats(habits, checkRecords);

  const [deleteTarget, setDeleteTarget] = useState<Habit | null>(null);

  const handleDeleteConfirm = useCallback(() => {
    if (!deleteTarget) return;
    deleteHabit(deleteTarget.id);
    deleteRecordsByHabitId(deleteTarget.id);
    setDeleteTarget(null);
  }, [deleteTarget, deleteHabit, deleteRecordsByHabitId]);

  const handleRequestDelete = useCallback(
    (id: string) => {
      const habit = habits.find((h) => h.id === id);
      if (habit) setDeleteTarget(habit);
    },
    [habits]
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(180,160,130,0.08),transparent_50%),radial-gradient(ellipse_at_100%_0%,rgba(160,140,120,0.06),transparent_40%),linear-gradient(180deg,transparent_0%,rgba(180,165,140,0.04)_100%)]" />
      <div className="relative mx-auto max-w-4xl p-4 md:p-8">
        <Header habitCount={habits.length} maxHabits={MAX_HABITS} />
        <HabitForm onAdd={addHabit} canAddMore={canAddMore} />
        <DashboardSection stats={dashboardStats} />
        <HabitTracker
          habits={habits}
          isChecked={isChecked}
          getMonthlyRate={getMonthlyRate}
          getWeeklyRate={getWeeklyRate}
          onToggleCheck={toggleCheck}
          onDeleteHabit={handleRequestDelete}
        />
      </div>

      <HabitDeleteDialog
        habitName={deleteTarget?.name ?? ""}
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        onConfirm={handleDeleteConfirm}
      />
    </main>
  );
}

export default App;
