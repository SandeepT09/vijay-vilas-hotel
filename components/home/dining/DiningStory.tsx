"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DINING_STORY } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DiningStoryProps = {
  className?: string;
};

/**
 * Premium restaurant storytelling block.
 */
export function DiningStory({ className }: DiningStoryProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("mx-auto max-w-3xl text-center", className)}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
    >
      <p className="text-caption text-gold-accent">
        <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
        {DINING_STORY.eyebrow}
        <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
      </p>
      <div className="mt-8 space-y-5 font-display text-h3 leading-snug text-dark text-balance tablet:text-h2">
        {DINING_STORY.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </motion.div>
  );
}
