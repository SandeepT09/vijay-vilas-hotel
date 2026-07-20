"use client";

import { motion, useReducedMotion } from "framer-motion";
import { travelInfo } from "@/data/destination";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TravelInfoProps = {
  className?: string;
};

/**
 * Practical travel information — future API ready.
 */
export function TravelInfo({ className }: TravelInfoProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn("relative", className)}
      data-travel-api-ready="true"
    >
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Travel Information</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Getting Around with Ease
        </h3>
      </header>

      <ul
        className="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-3"
        role="list"
      >
        {travelInfo.map((item, index) => (
          <motion.li
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6%" }}
            transition={{
              duration: 0.5,
              delay: Math.min(index * 0.04, 0.24),
              ease: luxuryEase,
            }}
            className={cn(
              "rounded-2xl border border-border/70 bg-white/70 p-5 shadow-soft backdrop-blur-md",
              "transition-all duration-300 hover:border-gold/35 hover-glass-reflection"
            )}
          >
            <p className="text-caption text-gold-accent">{item.label}</p>
            <p className="mt-2 font-display text-title text-dark">{item.value}</p>
            {item.hint ? (
              <p className="mt-2 font-sans text-small text-muted-foreground">
                {item.hint}
              </p>
            ) : null}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
