import type { DashboardStats } from "@/types";
import { StatCard } from "./StatCard";

interface DashboardSectionProps {
  stats: DashboardStats;
}

export function DashboardSection({ stats }: DashboardSectionProps) {
  const cards = [
    {
      label: "Avg Complete",
      value: stats.avgComplete.toFixed(1),
    },
    {
      label: "Avg Incomplete",
      value: stats.avgIncomplete.toFixed(1),
    },
    {
      label: "Longest streak",
      value: String(stats.longestStreak),
    },
    {
      label: "Current streak",
      value: String(stats.currentStreak),
    },
  ] as const;

  return (
    <section aria-label="동기부여 대시보드" className="dashboard-shell mb-7">
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        {cards.map((card) => (
          <StatCard key={card.label} label={card.label} value={card.value} />
        ))}
      </div>
    </section>
  );
}
