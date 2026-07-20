"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { AmenityCategory } from "@/lib/amenities";
import { AMENITY_FILTERS } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AmenitiesTabsProps = {
  active: AmenityCategory;
  onChange: (category: AmenityCategory) => void;
  className?: string;
};

/**
 * Luxury filter tabs for amenity categories.
 */
export function AmenitiesTabs({
  active,
  onChange,
  className,
}: AmenitiesTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter amenities by category"
      className={cn(
        "flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {AMENITY_FILTERS.map((filter) => {
        const selected = active === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(filter)}
            className={cn(
              "relative shrink-0 rounded-full px-4 py-2 font-sans text-[0.72rem] font-semibold tracking-wide transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              selected
                ? "text-dark"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {selected && (
              <motion.span
                layoutId="amenity-tab-pill"
                className="absolute inset-0 rounded-full border border-gold/40 bg-gold/15 shadow-soft"
                transition={{ duration: 0.35, ease: luxuryEase }}
              />
            )}
            <span className="relative z-10">{filter}</span>
          </button>
        );
      })}
      <AnimatePresence />
    </div>
  );
}
