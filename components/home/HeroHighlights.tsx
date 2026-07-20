"use client";

import {
  BedDouble,
  Clock,
  ParkingSquare,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_HIGHLIGHTS } from "@/lib/hero";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  bed: BedDouble,
  utensils: UtensilsCrossed,
  sparkles: Sparkles,
  parking: ParkingSquare,
  wifi: Wifi,
  clock: Clock,
};

type HeroHighlightsProps = {
  className?: string;
};

/**
 * Floating glass highlight cards — curated subset, not overcrowded.
 */
export function HeroHighlights({ className }: HeroHighlightsProps) {
  const reduceMotion = useReducedMotion();
  // Show 4 on mobile, up to 6 on larger screens via CSS
  const items = HERO_HIGHLIGHTS;

  return (
    <motion.ul
      className={cn(
        "grid grid-cols-2 gap-2.5 tablet:grid-cols-3 laptop:gap-3",
        className
      )}
      role="list"
      aria-label="Hotel highlights"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.07, delayChildren: 1.15 },
        },
      }}
    >
      {items.map((item, i) => {
        const Icon = iconMap[item.icon] ?? Sparkles;
        return (
          <motion.li
            key={item.label}
            variants={
              reduceMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: luxuryEase },
                    },
                  }
            }
            className={cn(
              "group rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 shadow-glass backdrop-blur-md",
              "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              "hover:-translate-y-1 hover:border-gold/30 hover:bg-white/[0.09]",
              // Soft float on larger screens for first few cards
              !reduceMotion && i % 2 === 0 && "laptop:translate-y-1",
              i >= 4 && "hidden tablet:list-item"
            )}
          >
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold transition-colors group-hover:bg-gold/25">
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="pt-1.5 font-sans text-[0.75rem] font-medium leading-snug tracking-wide text-white/85">
                {item.label}
              </span>
            </div>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
