import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ViewModeToggle } from "./ViewModeToggle";
import { formatWeekRange } from "@/lib/date-utils";
import type { MonthYear, ViewMode } from "@/types";

interface PeriodNavigatorProps {
  viewMode: ViewMode;
  monthYear: MonthYear;
  weekStart: string;
  onPrev: () => void;
  onNext: () => void;
  onViewModeChange: (mode: ViewMode) => void;
}

export function PeriodNavigator({
  viewMode,
  monthYear,
  weekStart,
  onPrev,
  onNext,
  onViewModeChange,
}: PeriodNavigatorProps) {
  const label =
    viewMode === "weekly"
      ? formatWeekRange(weekStart)
      : `${monthYear.year}년 ${monthYear.month + 1}월`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-center">
        <ViewModeToggle viewMode={viewMode} onViewModeChange={onViewModeChange} />
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-border/50 bg-muted/30 px-2 py-1.5">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onPrev}
          aria-label={viewMode === "weekly" ? "이전 주" : "이전 달"}
          className="rounded-lg"
        >
          <ChevronLeft className="size-4" />
        </Button>

        <h2 className="text-sm font-semibold tabular-nums">{label}</h2>

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onNext}
          aria-label={viewMode === "weekly" ? "다음 주" : "다음 달"}
          className="rounded-lg"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
