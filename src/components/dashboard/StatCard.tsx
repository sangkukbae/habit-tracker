import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <Card
      className={cn(
        "dashboard-stat-card gap-0 rounded-2xl border border-border/40 bg-muted/30 py-0",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_1px_3px_-1px_rgba(0,0,0,0.04)]",
        "transition-all duration-200 hover:bg-muted/50 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_6px_-2px_rgba(0,0,0,0.06)]"
      )}
    >
      <CardContent className="flex flex-col items-center justify-center px-3 py-5 md:py-6">
        <p className="font-display text-[1.75rem] font-semibold tabular-nums text-foreground md:text-[2rem]">
          {value}
        </p>
        <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/80">
          {label}
        </p>
      </CardContent>
    </Card>
  );
}
