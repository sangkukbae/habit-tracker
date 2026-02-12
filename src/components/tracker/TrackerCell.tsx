import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrackerCellProps {
  checked: boolean;
  isToday: boolean;
  isFuture: boolean;
  onClick: () => void;
}

export function TrackerCell({ checked, isToday, isFuture, onClick }: TrackerCellProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isFuture}
      className={cn(
        "flex items-center justify-center w-7 h-7 md:w-9 md:h-9 rounded-[10px] transition-all duration-150 shrink-0",
        checked && "bg-success shadow-[0_1px_2px_rgba(0,0,0,0.08)]",
        !checked && !isFuture && "bg-muted/70 hover:bg-muted",
        isFuture && "bg-muted/25 cursor-not-allowed",
        isToday && !checked && "ring-2 ring-success/50 bg-success/10",
        isToday && checked && "ring-2 ring-success/70",
        !isFuture && "hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-95",
      )}
      aria-label={isFuture ? "미래 날짜" : checked ? "체크 해제" : "체크"}
    >
      {checked && <Check className="size-4 text-success-foreground" strokeWidth={3} />}
    </button>
  );
}
