"use client";

import { motion } from "framer-motion";
import { REVIEW_FILTERS, type StayType } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ReviewFiltersProps = {
  active: StayType;
  onChange: (stayType: StayType) => void;
  className?: string;
};

/**
 * Luxury glass filter tabs for guest stay types.
 */
export function ReviewFilters({
  active,
  onChange,
  className,
}: ReviewFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter reviews by stay type"
      className={cn(
        "flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "rounded-2xl border border-border/60 bg-white/55 p-1.5 shadow-soft backdrop-blur-xl",
        className
      )}
    >
      {REVIEW_FILTERS.map((filter) => {
        const selected = active === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(filter)}
            className={cn(
              "relative shrink-0 rounded-xl px-4 py-2.5 font-sans text-[0.72rem] font-semibold tracking-wide transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              selected
                ? "text-dark"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {selected && (
              <motion.span
                layoutId="review-filter-pill"
                className="absolute inset-0 rounded-xl border border-gold/35 bg-gold/12 shadow-soft"
                transition={{ duration: 0.35, ease: luxuryEase }}
              />
            )}
            <span className="relative z-10">{filter}</span>
          </button>
        );
      })}
    </div>
  );
}
