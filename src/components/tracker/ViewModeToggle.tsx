import { cn } from "@/lib/utils";
import type { ViewMode } from "@/types";

interface ViewModeToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

const modes: { value: ViewMode; label: string }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

export function ViewModeToggle({ viewMode, onViewModeChange }: ViewModeToggleProps) {
  return (
    <div className="inline-flex items-center rounded-xl bg-muted/60 p-0.5" role="tablist">
      {modes.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          role="tab"
          onClick={() => onViewModeChange(value)}
          className={cn(
            "relative rounded-[10px] px-5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200",
            viewMode === value
              ? "bg-background text-foreground shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              : "text-muted-foreground hover:text-foreground/70"
          )}
          aria-selected={viewMode === value}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
