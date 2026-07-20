"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { DiningHero } from "@/components/home/dining/DiningHero";
import { DiningStory } from "@/components/home/dining/DiningStory";
import {
  DiningCards,
  DiningFeatureImage,
  diningIconMap,
} from "@/components/home/dining/DiningCards";
import { DiningGallery } from "@/components/home/dining/DiningGallery";
import { ChefQuote } from "@/components/home/dining/ChefQuote";
import { SignatureDishes } from "@/components/home/dining/SignatureDishes";
import { DiningCTA } from "@/components/home/dining/DiningCTA";
import {
  diningExperiences,
  diningFeatures,
  type DiningExperience,
} from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Signature Dining Experience — luxury culinary section for guests and locals.
 */
export function Dining() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<DiningExperience>(diningExperiences[0]);

  const onSelect = useCallback((experience: DiningExperience) => {
    setActive(experience);
  }, []);

  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="relative scroll-mt-24"
    >
      <DiningHero />

      <div className="relative overflow-hidden bg-[#F8F7F4]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-20 size-[36rem] rounded-full bg-gold/12 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-[35%] size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-52 right-1/4 size-[22rem] rounded-full bg-gold/10 blur-3xl"
        />

        <Container className="relative py-20 tablet:py-28 laptop:py-32">
          <h2 id="dining-heading" className="sr-only">
            A Culinary Experience Worth Remembering
          </h2>

          <DiningStory className="mb-16 laptop:mb-20" />

          {/* Interactive dining experiences */}
          <div className="mb-20 laptop:mb-28">
            <motion.header
              className="mb-10 max-w-2xl"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: luxuryEase }}
            >
              <p className="text-caption text-gold-accent">Dining Moments</p>
              <h3 className="mt-3 font-display text-h2 text-dark text-balance">
                From Sunrise Tables to Candlelit Nights
              </h3>
            </motion.header>

            <div className="grid items-start gap-10 laptop:grid-cols-12 laptop:gap-12">
              <div className="relative laptop:col-span-5">
                <DiningFeatureImage experience={active} />
                {/* Soft glow behind active selection */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-gold/15 blur-3xl transition-opacity duration-700"
                />
              </div>
              <div className="laptop:col-span-7">
                <DiningCards
                  experiences={diningExperiences}
                  activeId={active.id}
                  onSelect={onSelect}
                />
              </div>
            </div>
          </div>

          {/* Signature dishes */}
          <div className="mb-20 laptop:mb-28">
            <SignatureDishes />
          </div>

          {/* Chef quote */}
          <div className="mb-8 laptop:mb-12">
            <ChefQuote />
          </div>
        </Container>

        {/* Full-bleed gallery */}
        <div className="relative pb-4">
          <DiningGallery />
        </div>

        <Container className="relative py-20 tablet:py-28 laptop:py-32">
          {/* Features */}
          <div className="mb-16 laptop:mb-20">
            <header className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-caption text-gold-accent">Why Dine With Us</p>
              <h3 className="mt-3 font-display text-h2 text-dark text-balance">
                Hospitality Served With Every Course
              </h3>
            </header>
            <ul
              className="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-4"
              role="list"
            >
              {diningFeatures.map((feature, index) => {
                const Icon = diningIconMap[feature.icon] ?? Sparkles;
                return (
                  <motion.li
                    key={feature.id}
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
                      {feature.title}
                    </h4>
                    <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <DiningCTA />
        </Container>
      </div>
    </section>
  );
}
