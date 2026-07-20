"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingProps = {
  value: number;
  max?: number;
  /** When true, stars are buttons that call onChange */
  interactive?: boolean;
  onChange?: (value: number) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  "aria-label"?: string;
};

const sizeMap = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const;

export function Rating({
  value,
  max = 5,
  interactive = false,
  onChange,
  size = "md",
  className,
  "aria-label": ariaLabel,
}: RatingProps) {
  const [hover, setHover] = React.useState<number | null>(null);
  const display = hover ?? value;

  return (
    <div
      role={interactive ? "radiogroup" : "img"}
      aria-label={ariaLabel ?? `Rating ${value} out of ${max}`}
      className={cn("inline-flex items-center gap-1", className)}
    >
      {Array.from({ length: max }, (_, i) => {
        const starValue = i + 1;
        const filled = starValue <= display;

        if (!interactive) {
          return (
            <Star
              key={starValue}
              className={cn(
                sizeMap[size],
                filled
                  ? "fill-gold text-gold"
                  : "fill-transparent text-muted-foreground/40"
              )}
              aria-hidden
            />
          );
        }

        return (
          <button
            key={starValue}
            type="button"
            role="radio"
            aria-checked={starValue === value}
            aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onChange?.(starValue)}
          >
            <Star
              className={cn(
                sizeMap[size],
                filled
                  ? "fill-gold text-gold"
                  : "fill-transparent text-muted-foreground/40"
              )}
              aria-hidden
            />
          </button>
        );
      })}
    </div>
  );
}
