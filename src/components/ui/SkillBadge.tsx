"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  className?: string;
}

export function SkillBadge({ name, className }: SkillBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--border-custom)] bg-[var(--surface-alt)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--foreground-custom)] transition-shadow hover:shadow-[0_0_12px_var(--glow)]",
        className
      )}
    >
      {name}
    </motion.span>
  );
}
