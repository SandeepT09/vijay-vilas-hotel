"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { BanquetHero } from "@/components/home/banquet/BanquetHero";
import {
  EventCards,
  EventFeatureImage,
  banquetIconMap,
} from "@/components/home/banquet/EventCards";
import { EventTimeline } from "@/components/home/banquet/EventTimeline";
import { BanquetGallery } from "@/components/home/banquet/BanquetGallery";
import { EventPackages } from "@/components/home/banquet/EventPackages";
import { Testimonials } from "@/components/home/banquet/Testimonials";
import { BanquetCTA } from "@/components/home/banquet/BanquetCTA";
import {
  BANQUET_STORY,
  banquetFeatures,
  events,
  type BanquetEvent,
} from "@/lib/banquet";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Wedding & Banquet Experience — emotional luxury celebrations section.
 */
export function Banquet() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<BanquetEvent>(events[0]);

  const onSelect = useCallback((event: BanquetEvent) => {
    setActive(event);
  }, []);

  return (
    <section
      id="banquet"
      aria-labelledby="banquet-heading"
      className="relative scroll-mt-24"
    >
      <BanquetHero />

      <div className="relative overflow-hidden bg-[#F8F7F4]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-24 size-[36rem] rounded-full bg-gold/12 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-[40%] size-[28rem] rounded-full bg-gold-accent/8 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-1/4 bottom-40 size-[22rem] rounded-full bg-gold/10 blur-3xl"
        />

        <Container className="relative py-20 tablet:py-28 laptop:py-32">
          {/* Storytelling */}
          <motion.div
            className="mx-auto mb-16 max-w-3xl text-center laptop:mb-20"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.75, ease: luxuryEase }}
          >
            <p className="text-caption text-gold-accent">
              <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
              {BANQUET_STORY.eyebrow}
              <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            </p>
            <h2 id="banquet-heading" className="sr-only">
              {BANQUET_STORY.headline}
            </h2>
            <div className="mt-8 space-y-5 font-display text-h3 leading-snug text-dark text-balance tablet:text-h2">
              {BANQUET_STORY.paragraphs.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.div>

          {/* Interactive experience */}
          <div className="mb-20 laptop:mb-28">
            <motion.header
              className="mb-10 max-w-2xl"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: luxuryEase }}
            >
              <p className="text-caption text-gold-accent">Occasions</p>
              <h3 className="mt-3 font-display text-h2 text-dark text-balance">
                Every Celebration, Thoughtfully Hosted
              </h3>
            </motion.header>

            <div className="grid items-start gap-10 laptop:grid-cols-12 laptop:gap-12">
              <div className="relative laptop:col-span-5">
                <EventFeatureImage event={active} />
              </div>
              <div className="laptop:col-span-7">
                <EventCards
                  events={events}
                  activeId={active.id}
                  onSelect={onSelect}
                />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20 laptop:mb-28">
            <EventTimeline />
          </div>

          {/* Features */}
          <div className="mb-8 laptop:mb-12">
            <header className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-caption text-gold-accent">Signature Touches</p>
              <h3 className="mt-3 font-display text-h2 text-dark text-balance">
                Everything Your Celebration Needs
              </h3>
            </header>
            <ul
              className="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-3"
              role="list"
            >
              {banquetFeatures.map((feature, index) => {
                const Icon = banquetIconMap[feature.icon] ?? Sparkles;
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
        </Container>

        <div className="relative pb-4">
          <BanquetGallery />
        </div>

        <Container className="relative py-20 tablet:py-28 laptop:py-32">
          <div className="mb-16 laptop:mb-20">
            <EventPackages />
          </div>

          <div className="mb-16 laptop:mb-20">
            <Testimonials />
          </div>

          <BanquetCTA />
        </Container>
      </div>
    </section>
  );
}
