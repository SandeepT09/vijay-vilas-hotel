"use client";

import { Award } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { awards } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AwardsProps = {
  className?: string;
};

/**
 * Future awards placeholders.
 */
export function Awards({ className }: AwardsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Recognition</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Marks of Excellence
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          Placeholders for awards and distinctions—ready when recognitions arrive.
        </p>
      </header>

      <ul
        className="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-4"
        role="list"
      >
        {awards.map((award, index) => (
          <motion.li
            key={award.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6%" }}
            transition={{
              duration: 0.5,
              delay: Math.min(index * 0.05, 0.25),
              ease: luxuryEase,
            }}
            className={cn(
              "rounded-2xl border border-border/70 bg-white/65 p-6 text-center shadow-soft backdrop-blur-md",
              "transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-medium hover-glass-reflection"
            )}
          >
            <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-accent">
              <Award className="size-5" aria-hidden />
            </span>
            <h4 className="mt-4 font-display text-title text-dark">
              {award.title}
            </h4>
            <p className="mt-2 text-caption normal-case tracking-normal text-muted-foreground">
              {award.subtitle}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
