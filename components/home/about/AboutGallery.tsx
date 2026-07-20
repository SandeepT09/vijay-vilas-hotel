"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/common/Container";
import { aboutGallery, type AboutGalleryItem } from "@/lib/about";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryRowProps = {
  item: AboutGalleryItem;
  index: number;
};

function GalleryRow({ item, index }: GalleryRowProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [40, -40]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduceMotion ? [1, 1, 1] : [1.06, 1, 1.04]
  );

  const reverse = index % 2 === 1;
  const isFeature = index === 0;

  return (
    <article
      ref={ref}
      className={cn(
        "relative grid items-center gap-8 laptop:gap-12",
        isFeature ? "laptop:grid-cols-1" : "laptop:grid-cols-12"
      )}
    >
      {/* Media */}
      <motion.div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-muted shadow-large",
          isFeature
            ? "aspect-[16/10] laptop:aspect-[21/9]"
            : "aspect-[4/3] laptop:col-span-7",
          !isFeature && reverse && "laptop:col-start-6"
        )}
        initial={reduceMotion ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.85, ease: luxuryEase }}
      >
        <motion.div className="absolute inset-0" style={{ scale }}>
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes={
              isFeature
                ? "100vw"
                : "(max-width: 1024px) 100vw, 60vw"
            }
            className="object-cover"
            priority={index === 0}
          />
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/35 via-transparent to-transparent"
        />
        {/* Glass caption chip on feature */}
        {isFeature && (
          <div className="absolute bottom-5 left-5 right-5 tablet:left-8 tablet:right-auto tablet:max-w-md">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 shadow-glass backdrop-blur-xl tablet:p-5">
              <p className="text-caption text-gold">{item.title}</p>
              <p className="mt-2 font-sans text-small text-white/90">
                {item.description}
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Floating text card — non-feature rows */}
      {!isFeature && (
        <motion.div
          className={cn(
            "relative z-10 laptop:col-span-5",
            reverse
              ? "laptop:col-start-1 laptop:row-start-1"
              : "laptop:-ml-8 desktop:-ml-12",
            !reverse && "laptop:col-start-8"
          )}
          style={{ y }}
          initial={reduceMotion ? false : { opacity: 0, x: reverse ? -24 : 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, delay: 0.1, ease: luxuryEase }}
        >
          <div
            className={cn(
              "rounded-2xl border border-gold/20 bg-white/90 p-6 shadow-floating backdrop-blur-md",
              "tablet:p-8",
              reverse ? "laptop:mr-[-2rem]" : "laptop:ml-[-2rem]"
            )}
          >
            <p className="text-caption text-gold-accent">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-display text-h3 text-dark">{item.title}</h3>
            <div className="mt-4 h-px w-12 bg-gold/50" aria-hidden />
            <p className="mt-4 font-sans text-body leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        </motion.div>
      )}
    </article>
  );
}

/**
 * Cinematic scrolling gallery driven by `aboutGallery` array.
 * Add items to the array — layout adapts without code changes.
 */
export function AboutGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-[#F8F7F4]">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-32 size-[28rem] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-40 left-0 size-[22rem] rounded-full bg-gold-accent/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-24 laptop:py-32">
        <motion.div
          className="mb-14 max-w-xl laptop:mb-20"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            04 · Visual Journey
          </p>
          <h2 className="mt-4 font-display text-h2 text-dark text-balance">
            Architecture that welcomes you in
          </h2>
          <p className="mt-4 font-sans text-body text-muted-foreground">
            A glimpse into the spaces that make Vijay Vilas unforgettable.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16 tablet:gap-20 laptop:gap-28">
          {aboutGallery.map((item, index) => (
            <GalleryRow key={`${item.image}-${item.title}`} item={item} index={index} />
          ))}
        </div>
      </Container>
    </div>
  );
}
