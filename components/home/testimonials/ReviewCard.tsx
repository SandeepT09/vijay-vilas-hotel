"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ReviewCardProps = {
  review: Testimonial;
  index?: number;
  variant?: "glass" | "magazine" | "compact";
  className?: string;
};

/**
 * Reusable glass / magazine review card.
 */
export function ReviewCard({
  review,
  index = 0,
  variant = "glass",
  className,
}: ReviewCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.28),
        ease: luxuryEase,
      }}
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border p-5 shadow-soft backdrop-blur-md",
        "transition-all duration-300 hover:-translate-y-1 hover:shadow-medium hover-glass-reflection",
        "focus-within:ring-2 focus-within:ring-gold",
        review.featured
          ? "border-gold/40 bg-gold/8"
          : "border-border/70 bg-white/70 hover:border-gold/30",
        variant === "magazine" && "p-0 overflow-hidden",
        className
      )}
    >
      {variant === "magazine" ? (
        <>
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            <Image
              src={review.avatar}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <CardBody review={review} />
          </div>
        </>
      ) : (
        <CardBody review={review} showAvatar />
      )}
    </motion.article>
  );
}

function CardBody({
  review,
  showAvatar = false,
}: {
  review: Testimonial;
  showAvatar?: boolean;
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {showAvatar ? (
            <div className="relative size-12 overflow-hidden rounded-full border border-gold/25">
              <Image
                src={review.avatar}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
          ) : null}
          <div>
            <h3 className="font-display text-title text-dark">{review.name}</h3>
            <p className="text-caption normal-case tracking-normal text-muted-foreground">
              {review.city}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-gold/20 bg-gold/8 px-2.5 py-1 text-caption text-gold-accent">
          {review.stayType}
        </span>
      </div>

      <div
        className="mt-3 flex gap-0.5"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "size-3.5",
              i < review.rating
                ? "fill-gold text-gold"
                : "fill-transparent text-border"
            )}
            aria-hidden
          />
        ))}
      </div>

      <p className="mt-4 flex-1 font-sans text-small leading-relaxed text-muted-foreground">
        “{review.review}”
      </p>
      <p className="mt-4 text-caption normal-case tracking-normal text-muted-foreground/80">
        {review.date}
      </p>
    </>
  );
}
