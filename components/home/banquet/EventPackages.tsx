"use client";

import { motion, useReducedMotion } from "framer-motion";
import { eventPackages } from "@/lib/banquet";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type EventPackagesProps = {
  className?: string;
};

/**
 * Celebration package placeholders — no prices.
 */
export function EventPackages({ className }: EventPackagesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Celebration Packages</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Choose the Rhythm of Your Occasion
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          Each package is a starting point—refined further around your guests, rituals and vision.
        </p>
      </header>

      <ul
        className="grid gap-5 tablet:grid-cols-2 laptop:grid-cols-4"
        role="list"
      >
        {eventPackages.map((pkg, index) => (
          <motion.li
            key={pkg.id}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{
              duration: 0.55,
              delay: Math.min(index * 0.07, 0.28),
              ease: luxuryEase,
            }}
            className={cn(
              "group relative flex h-full flex-col rounded-2xl border p-6 shadow-soft backdrop-blur-md",
              "transition-all duration-300 hover:-translate-y-1 hover:shadow-medium hover-glass-reflection",
              pkg.featured
                ? "border-gold bg-gold/10 shadow-gold"
                : "border-border/70 bg-white/70 hover:border-gold/35"
            )}
          >
            {pkg.featured ? (
              <span className="mb-4 inline-flex w-fit rounded-full border border-gold/30 bg-gold/15 px-3 py-1 text-caption text-gold-accent">
                Most Chosen
              </span>
            ) : (
              <span className="mb-4 inline-block h-6" aria-hidden />
            )}
            <h4 className="font-display text-h4 text-dark">{pkg.name}</h4>
            <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
              {pkg.tagline}
            </p>
            <ul className="mt-6 flex flex-1 flex-col gap-2.5" role="list">
              {pkg.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-sans text-small text-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
