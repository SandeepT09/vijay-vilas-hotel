"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ReviewCard } from "@/components/home/testimonials/ReviewCard";
import type { Testimonial } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ReviewGridProps = {
  reviews: Testimonial[];
  className?: string;
};

/**
 * Magazine + masonry + alternating + horizontal — not a simple carousel.
 */
export function ReviewGrid({ reviews, className }: ReviewGridProps) {
  const reduceMotion = useReducedMotion();
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  if (!reviews.length) {
    return (
      <p className="py-12 text-center font-sans text-body text-muted-foreground">
        No stories for this filter yet—explore another stay type.
      </p>
    );
  }

  const magazine = reviews.slice(0, 2);
  const masonry = reviews.slice(2, 6);
  const alternating = reviews.slice(6, 8);
  const horizontal = reviews;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={reviews.map((r) => r.id).join("-")}
        className={cn("space-y-10 laptop:space-y-14", className)}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: luxuryEase }}
      >
        {magazine.length > 0 && (
          <div className="grid gap-5 tablet:grid-cols-2">
            {magazine.map((review, i) => (
              <ReviewCard
                key={review.id}
                review={review}
                index={i}
                variant="magazine"
              />
            ))}
          </div>
        )}

        {masonry.length > 0 && (
          <div className="columns-1 gap-5 tablet:columns-2 laptop:columns-3">
            {masonry.map((review, i) => (
              <div key={review.id} className="mb-5 break-inside-avoid">
                <ReviewCard review={review} index={i} />
              </div>
            ))}
          </div>
        )}

        {alternating.length > 0 && (
          <div className="space-y-6">
            {alternating.map((review, i) => {
              const reverse = i % 2 === 1;
              return (
                <motion.article
                  key={review.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: luxuryEase }}
                  className={cn(
                    "grid overflow-hidden rounded-2xl border border-border/60 bg-white/60 shadow-soft backdrop-blur-md",
                    "tablet:grid-cols-2 hover-glass-reflection"
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-col justify-center p-6 tablet:p-10",
                      reverse && "tablet:order-2"
                    )}
                  >
                    <p className="text-caption text-gold-accent">
                      {review.stayType} · {review.city}
                    </p>
                    <p className="mt-4 font-display text-h4 italic leading-snug text-dark text-balance">
                      “{review.review}”
                    </p>
                    <p className="mt-5 font-sans text-body font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="mt-1 text-caption normal-case tracking-normal text-muted-foreground">
                      {review.date}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "relative min-h-[220px] bg-muted tablet:min-h-[280px]",
                      reverse && "tablet:order-1"
                    )}
                  >
                    <Image
                      src={review.avatar}
                      alt={`Stay memory shared by ${review.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <div>
          <p className="mb-5 text-center text-caption text-gold-accent">
            More Guest Voices
          </p>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {horizontal.map((review, i) => (
                <div
                  key={`h-${review.id}`}
                  className="min-w-0 flex-[0_0_85%] min-[425px]:flex-[0_0_70%] tablet:flex-[0_0_45%] laptop:flex-[0_0_32%]"
                >
                  <ReviewCard review={review} index={i} variant="compact" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
