"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { galleryHorizontal, type GalleryItem } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryHorizontalProps = {
  onOpen: (item: GalleryItem) => void;
  className?: string;
  /** Hide internal heading when parent section already provides one */
  hideHeader?: boolean;
};

/**
 * Apple-style horizontal cinematic strip.
 */
export function GalleryHorizontal({
  onOpen,
  className,
  hideHeader = false,
}: GalleryHorizontalProps) {
  const reduceMotion = useReducedMotion();
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: true,
    skipSnaps: true,
  });

  return (
    <div className={cn("relative", className)}>
      {!hideHeader ? (
        <header className="mx-auto mb-10 max-w-2xl px-4 text-center tablet:px-6">
          <p className="text-caption text-gold-accent">Cinematic Walk</p>
          <h3 className="mt-3 font-display text-h2 text-dark text-balance">
            Drift Through the Property
          </h3>
          <p className="mt-3 font-sans text-body text-muted-foreground">
            Large landscape frames—scroll sideways as if moving through the hotel.
          </p>
        </header>
      ) : null}

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 pl-4 tablet:gap-6 tablet:pl-6 laptop:pl-8">
          {galleryHorizontal.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onOpen(item)}
              aria-label={`Open ${item.title}`}
              initial={reduceMotion ? false : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{
                duration: 0.65,
                delay: Math.min(index * 0.05, 0.3),
                ease: luxuryEase,
              }}
              className={cn(
                "group relative min-w-0 shrink-0 overflow-hidden rounded-2xl bg-muted text-left shadow-large",
                "aspect-[16/10] w-[85vw] max-w-[520px] tablet:w-[520px] laptop:w-[640px]",
                "border border-transparent transition-all duration-500 hover:border-gold/40 hover-glass-reflection",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              )}
            >
              <Image
                src={item.image}
                alt={item.description}
                fill
                sizes="(max-width: 768px) 85vw, 640px"
                className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-dark/65 via-transparent to-dark/10"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-caption text-gold">{item.category}</p>
                <h4 className="mt-2 font-display text-h4 text-white">
                  {item.title}
                </h4>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
