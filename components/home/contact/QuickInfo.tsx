"use client";

import { motion, useReducedMotion } from "framer-motion";
import { quickInfo } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type QuickInfoProps = {
  className?: string;
};

/**
 * Quick hospitality information strip.
 */
export function QuickInfo({ className }: QuickInfoProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.ul
      className={cn(
        "grid grid-cols-2 gap-3 tablet:grid-cols-3 laptop:grid-cols-5",
        className
      )}
      role="list"
      aria-label="Quick hotel information"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.6, ease: luxuryEase }}
    >
      {quickInfo.map((item) => (
        <li
          key={item.id}
          className={cn(
            "rounded-2xl border border-border/70 bg-white/65 px-4 py-4 text-center shadow-soft backdrop-blur-md",
            "transition-all duration-300 hover:border-gold/30 hover-glass-reflection"
          )}
        >
          <p className="text-caption text-gold-accent">{item.label}</p>
          <p className="mt-2 font-display text-title text-dark">{item.value}</p>
        </li>
      ))}
    </motion.ul>
  );
}
