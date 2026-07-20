"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { galleryTimeline } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryTimelineProps = {
  className?: string;
};

/**
 * Visual guest journey — Arrival through Departure.
 */
export function GalleryTimeline({ className }: GalleryTimelineProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Guest Journey</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          A Day Told in Six Frames
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          From first arrival to final farewell—each chapter of the stay, visualized.
        </p>
      </header>

      <ol
        className="grid gap-6 tablet:grid-cols-2 laptop:grid-cols-3"
        aria-label="Hotel journey timeline"
      >
        {galleryTimeline.map((step, index) => (
          <motion.li
            key={step.id}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{
              duration: 0.6,
              delay: Math.min(index * 0.06, 0.3),
              ease: luxuryEase,
            }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-white/60 shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 hover:shadow-medium hover-glass-reflection"
          >
            <div className="relative aspect-[16/11] overflow-hidden bg-muted">
              <Image
                src={step.image}
                alt={step.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute left-4 top-4 rounded-full border border-gold/30 bg-white/90 px-3 py-1 text-caption text-gold-accent backdrop-blur-md">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-display text-title text-dark">{step.title}</h4>
              <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
