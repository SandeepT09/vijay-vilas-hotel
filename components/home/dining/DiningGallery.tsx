"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { diningGallery } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DiningGalleryProps = {
  className?: string;
};

/**
 * Horizontal cinematic dining gallery.
 * Add images to `diningGallery` — layout adapts automatically.
 */
export function DiningGallery({ className }: DiningGalleryProps) {
  const reduceMotion = useReducedMotion();
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: true,
    skipSnaps: true,
  });

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-10 max-w-2xl px-4 text-center tablet:px-6">
        <p className="text-caption text-gold-accent">Atmosphere</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          Moments Around the Table
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          A cinematic glance at the spaces where flavour, light and conversation meet.
        </p>
      </header>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 pl-4 tablet:gap-5 tablet:pl-6 laptop:pl-8">
          {diningGallery.map((item, index) => (
            <motion.figure
              key={item.id}
              className={cn(
                "relative min-w-0 shrink-0 overflow-hidden rounded-2xl bg-muted shadow-medium",
                index % 3 === 0
                  ? "aspect-[4/5] w-[72vw] max-w-[320px] tablet:w-[280px] laptop:w-[340px]"
                  : index % 3 === 1
                    ? "aspect-[3/4] w-[68vw] max-w-[280px] tablet:w-[240px] laptop:w-[300px]"
                    : "aspect-[5/4] w-[78vw] max-w-[360px] tablet:w-[320px] laptop:w-[380px]"
              )}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.04, 0.28),
                ease: luxuryEase,
              }}
            >
              <Image
                src={item.image}
                alt={`${item.title} — ${item.description}`}
                fill
                sizes="(max-width: 768px) 75vw, 340px"
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/75 to-transparent p-4 pt-12">
                <span className="text-caption text-gold">{item.title}</span>
                <p className="mt-1 font-sans text-small text-white/85">
                  {item.description}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </div>
  );
}
