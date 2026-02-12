import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrackerCell } from "./TrackerCell";
import { ProgressBar } from "./ProgressBar";
import type { Habit } from "@/types";
import { isFutureDate, isToday } from "@/lib/date-utils";

interface TrackerRowProps {
  habit: Habit;
  dates: string[];
  isChecked: (date: string) => boolean;
  onToggleCheck: (date: string) => void;
  onDelete: () => void;
  rate: number;
}

export function TrackerRow({
  habit,
  dates,
  isChecked,
  onToggleCheck,
  onDelete,
  rate,
}: TrackerRowProps) {
  return (
    <tr className="group transition-colors hover:bg-muted/20">
      <td className="sticky left-0 z-10 bg-card group-hover:bg-muted/20 px-1.5 py-1.5 transition-colors md:px-2 md:py-2">
        <div className="flex min-w-[60px] items-center gap-1 md:min-w-[110px] md:gap-1.5">
          <span className="truncate text-[13px] font-semibold text-foreground/90">{habit.name}</span>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onDelete}
            className="shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
            aria-label={`${habit.name} 삭제`}
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </td>

      {dates.map((date) => (
        <td key={date} className="px-0.5 py-1.5">
          <TrackerCell
            checked={isChecked(date)}
            isToday={isToday(date)}
            isFuture={isFutureDate(date)}
            onClick={() => onToggleCheck(date)}
          />
        </td>
      ))}

      <td className="sticky right-0 z-10 bg-card group-hover:bg-muted/20 pl-2 pr-1.5 py-1.5 transition-colors md:pl-3 md:pr-2 md:py-2">
        <ProgressBar value={rate} />
      </td>
    </tr>
  );
}
