"use client";

import { useState } from "react";
import {
  BedDouble,
  ConciergeBell,
  HandCoins,
  MapPin,
  PartyPopper,
  Sparkles,
  Trees,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { whyGuestsLoveUs, type LoveReason } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<LoveReason["icon"], LucideIcon> = {
  hospitality: ConciergeBell,
  rooms: BedDouble,
  food: UtensilsCrossed,
  location: MapPin,
  banquet: PartyPopper,
  staff: Users,
  value: HandCoins,
  peace: Trees,
};

type WhyGuestsLoveUsProps = {
  className?: string;
};

/**
 * Interactive reasons guests choose Vijay Vilas.
 */
export function WhyGuestsLoveUs({ className }: WhyGuestsLoveUsProps) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(whyGuestsLoveUs[0]?.id ?? "");

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Why Guests Love Us</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          The Details Behind Every Return Visit
        </h3>
      </header>

      <ul
        className="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-4"
        role="list"
      >
        {whyGuestsLoveUs.map((reason, index) => {
          const Icon = iconMap[reason.icon] ?? Sparkles;
          const active = activeId === reason.id;
          return (
            <motion.li
              key={reason.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.04, 0.28),
                ease: luxuryEase,
              }}
            >
              <button
                type="button"
                onClick={() => setActiveId(reason.id)}
                onMouseEnter={() => setActiveId(reason.id)}
                onFocus={() => setActiveId(reason.id)}
                aria-pressed={active}
                className={cn(
                  "group flex h-full w-full flex-col rounded-2xl border p-5 text-left shadow-soft backdrop-blur-md",
                  "transition-all duration-300 hover:-translate-y-0.5 hover-glass-reflection",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                  active
                    ? "border-gold bg-gold/10 shadow-gold"
                    : "border-border/70 bg-white/70 hover:border-gold/35"
                )}
              >
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-2xl transition-colors",
                    active
                      ? "bg-gold text-dark shadow-gold"
                      : "bg-gold/12 text-gold-accent"
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <h4 className="mt-4 font-display text-title text-dark">
                  {reason.title}
                </h4>
                <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
