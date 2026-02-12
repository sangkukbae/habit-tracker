import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0~100
}

export function ProgressBar({ value }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-1.5 min-w-[56px] md:min-w-[85px] md:gap-2.5">
      <div className="h-[5px] flex-1 rounded-full bg-muted/80 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            value === 100
              ? "bg-success"
              : value >= 50
                ? "bg-primary/80"
                : "bg-primary/50"
          )}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className={cn(
        "text-[11px] tabular-nums w-8 text-right font-medium",
        value === 100 ? "font-bold text-success" : "text-muted-foreground"
      )}>
        {value}%
      </span>
    </div>
  );
}
