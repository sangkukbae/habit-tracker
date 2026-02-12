interface HeaderProps {
  habitCount: number;
  maxHabits: number;
}

export function Header({ habitCount, maxHabits }: HeaderProps) {
  return (
    <header className="flex items-end justify-between pb-7 pt-2">
      <div>
        <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
          Daily Routine
        </p>
        <h1 className="font-display text-[1.75rem] font-semibold leading-none tracking-tight md:text-3xl">
          Habit Tracker
        </h1>
      </div>
      <span className="rounded-full bg-primary/[0.07] px-2.5 py-1 text-xs font-semibold tabular-nums text-primary">
        {habitCount}/{maxHabits}
      </span>
    </header>
  );
}
