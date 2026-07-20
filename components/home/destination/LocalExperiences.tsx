"use client";

import {
  Camera,
  Flower2,
  Hammer,
  ShoppingBag,
  Sparkles,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { localExperiences, type LocalExperience } from "@/data/destination";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<LocalExperience["icon"], LucideIcon> = {
  perfume: Flower2,
  craft: Hammer,
  cuisine: UtensilsCrossed,
  photo: Camera,
  shop: ShoppingBag,
  family: Users,
};

type LocalExperiencesProps = {
  className?: string;
};

/**
 * Local experience cards.
 */
export function LocalExperiences({ className }: LocalExperiencesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Local Experiences</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Ways to Feel Kannauj
        </h3>
      </header>

      <ul
        className="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-3"
        role="list"
      >
        {localExperiences.map((item, index) => {
          const Icon = iconMap[item.icon] ?? Sparkles;
          return (
            <motion.li
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.04, 0.28),
                ease: luxuryEase,
              }}
              className={cn(
                "rounded-2xl border border-border/70 bg-white/70 p-5 shadow-soft backdrop-blur-md",
                "transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-medium hover-glass-reflection"
              )}
            >
              <span className="flex size-11 items-center justify-center rounded-2xl bg-gold/12 text-gold-accent">
                <Icon className="size-5" aria-hidden />
              </span>
              <h4 className="mt-4 font-display text-title text-dark">
                {item.title}
              </h4>
              <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
