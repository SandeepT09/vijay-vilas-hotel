"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useReservation } from "@/components/layout/ReservationContext";
import { useLenis } from "@/components/layout/SmoothScroll";
import { CTA_LABEL } from "@/lib/constants";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroButtonsProps = {
  className?: string;
};

/**
 * Primary Reserve CTA + glass Explore Rooms secondary.
 */
export function HeroButtons({ className }: HeroButtonsProps) {
  const { openReserve } = useReservation();
  const { scrollTo } = useLenis();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "mt-9 flex flex-col gap-3 min-[425px]:flex-row min-[425px]:items-center min-[425px]:gap-4",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.85, duration: 0.75, ease: luxuryEase }}
    >
      <button
        type="button"
        onClick={() => openReserve()}
        aria-haspopup="dialog"
        aria-label={CTA_LABEL}
        data-cursor="hover"
        className={cn(
          "group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-2xl px-9",
          "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "hover:scale-[1.02] hover:bg-gold-accent hover:text-white hover:shadow-[0_0_32px_rgba(199,169,107,0.35)]",
          "active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark",
          "hover-gold-shine motion-reduce:hover:scale-100"
        )}
      >
        <span className="relative z-10">{CTA_LABEL}</span>
      </button>

      <button
        type="button"
        onClick={() => scrollTo("#rooms", { offset: -96 })}
        aria-label="Explore Rooms"
        data-cursor="hover"
        className={cn(
          "group inline-flex h-14 items-center justify-center rounded-2xl border border-white/30 px-9",
          "bg-white/5 font-sans text-button font-semibold text-white backdrop-blur-md",
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "hover:border-gold/50 hover:bg-white/10 hover:text-gold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
        )}
      >
        Explore Rooms
      </button>
    </motion.div>
  );
}
