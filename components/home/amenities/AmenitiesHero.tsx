"use client";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import type { Amenity } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AmenitiesHeroProps = {
  amenity: Amenity;
  className?: string;
};

/**
 * Active amenity title + description panel (synced with selection).
 */
export function AmenitiesHero({ amenity, className }: AmenitiesHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("min-h-[7.5rem]", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={amenity.id}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">{amenity.category}</p>
          <h3 className="mt-2 font-display text-h3 text-dark">{amenity.title}</h3>
          <p className="mt-3 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            {amenity.description}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
