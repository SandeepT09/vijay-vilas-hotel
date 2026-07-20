"use client";

import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import type { Amenity } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AmenityImageProps = {
  amenity: Amenity;
  className?: string;
};

/**
 * Large feature image that crossfades with the active amenity.
 */
export function AmenityImage({ amenity, className }: AmenityImageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-large tablet:aspect-[5/6] laptop:aspect-[4/5] desktop:min-h-[560px]",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={amenity.id}
          className="absolute inset-0"
          initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <Image
            src={amenity.image}
            alt={amenity.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
            priority={amenity.id === 1}
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-dark/10"
      />
    </div>
  );
}
