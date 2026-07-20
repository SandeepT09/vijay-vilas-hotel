"use client";

import { motion } from "framer-motion";
import {
  GALLERY_FILTERS,
  type GalleryCategory,
} from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryFiltersProps = {
  active: GalleryCategory;
  onChange: (category: GalleryCategory) => void;
  className?: string;
};

/**
 * Luxury glass filter tabs with animated gold underline.
 */
export function GalleryFilters({
  active,
  onChange,
  className,
}: GalleryFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter gallery by category"
      className={cn(
        "flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "rounded-2xl border border-border/60 bg-white/55 p-1.5 shadow-soft backdrop-blur-xl",
        className
      )}
    >
      {GALLERY_FILTERS.map((filter) => {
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
                layoutId="gallery-filter-pill"
                className="absolute inset-0 rounded-xl border border-gold/35 bg-gold/12 shadow-soft"
                transition={{ duration: 0.35, ease: luxuryEase }}
              />
            )}
            <span className="relative z-10">{filter}</span>
            {selected && (
              <motion.span
                layoutId="gallery-filter-underline"
                className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                transition={{ duration: 0.35, ease: luxuryEase }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
