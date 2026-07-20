"use client";

import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export function AnimatedCounter({
  to,
  from = 0,
  duration = 1600,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const { ref, value } = useAnimatedCounter({ from, to, duration, decimals });

  return (
    <span
      ref={(node) => {
        ref.current = node;
      }}
      className={cn(
        "font-display text-h2 tabular-nums text-foreground",
        className
      )}
    >
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
