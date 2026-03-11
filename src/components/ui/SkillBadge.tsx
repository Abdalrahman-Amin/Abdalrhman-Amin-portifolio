"use client";

import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  className?: string;
}

export function SkillBadge({ name, className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--border-custom)] bg-[var(--surface-alt)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--foreground-custom)] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_12px_var(--glow)]",
        className
      )}
    >
      {name}
    </span>
  );
}
