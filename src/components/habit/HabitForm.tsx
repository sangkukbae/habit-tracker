import { useState, useRef, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface HabitFormProps {
  onAdd: (name: string) => { success: boolean; error?: string };
  canAddMore: boolean;
}

export function HabitForm({ onAdd, canAddMore }: HabitFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const result = onAdd(name);
    if (result.success) {
      setName("");
      setError(null);
      inputRef.current?.focus();
    } else {
      setError(result.error ?? null);
      inputRef.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 pb-7">
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          placeholder={canAddMore ? "새로운 습관 입력" : "최대 10개까지 등록 가능합니다"}
          disabled={!canAddMore}
          aria-invalid={!!error}
          aria-describedby={error ? "habit-form-error" : undefined}
          className="h-10 rounded-xl border-border/60 bg-muted/30 px-4 text-sm placeholder:text-muted-foreground/70 focus-visible:bg-background"
        />
        <Button
          type="submit"
          disabled={!canAddMore}
          size="default"
          className="shrink-0 rounded-xl px-5 font-semibold"
        >
          <Plus className="size-4" />
          추가
        </Button>
      </div>
      {error && (
        <p id="habit-form-error" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
