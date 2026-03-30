"use client";

import { useSpoilerLevel } from "@/hooks/useSpoilerLevel";
import { cn } from "@/lib/utils";

const levels = [
  { value: 0, label: "Zero" },
  { value: 1, label: "Leve" },
  { value: 2, label: "Medio" },
  { value: 3, label: "Total" }
] as const;

export function SpoilerLevelSwitch() {
  const { spoilerLevel, setSpoilerLevel } = useSpoilerLevel();

  return (
    <div className="panel flex flex-wrap items-center gap-1 rounded-none p-1">
      {levels.map((level) => (
        <button
          key={level.value}
          className={cn(
            "stamp-cut flex-1 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55 transition duration-200 sm:flex-none sm:text-[11px] sm:tracking-[0.2em]",
            spoilerLevel === level.value && "bg-ember text-white shadow-stamp"
          )}
          onClick={() => setSpoilerLevel(level.value)}
          type="button"
        >
          {level.label}
        </button>
      ))}
    </div>
  );
}
