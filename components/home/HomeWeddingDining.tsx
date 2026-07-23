"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { events } from "@/lib/banquet";
import { diningExperiences } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const wedding = events.find((e) => e.id === 1) ?? events[0];
const dining = diningExperiences.find((d) => d.id === 3) ?? diningExperiences[0];

/**
 * Homepage Wedding & Dining — combined conversion preview.
 * Full experiences: /banquet · /dining
 */
export function HomeWeddingDining() {
  const reduceMotion = useReducedMotion();

  const cards = [
    {
      id: "wedding",
      eyebrow: "Weddings & Events",
      title: wedding.title,
      description:
        "Grand celebrations, intimate vows and memorable gatherings—hosted with grace.",
      image: wedding.image,
      imageAlt: wedding.imageAlt,
      href: "/banquet",
      cta: "Plan Your Celebration",
      anchorId: "banquet",
    },
    {
      id: "dining",
      eyebrow: "Fine Dining",
      title: dining.title,
      description:
        "Fresh flavours, elegant ambience and hospitality that turns meals into memories.",
      image: dining.image,
      imageAlt: dining.imageAlt,
      href: "/dining",
      cta: "Reserve a Table",
      anchorId: "dining",
    },
  ];

  return (
    <section
      id="celebrations"
      aria-labelledby="celebrations-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      {/* Keep legacy anchors reachable for nav */}
      <span id="banquet" className="sr-only" />
      <span id="dining" className="sr-only" />

      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-24 size-[28rem] rounded-full bg-gold/12 blur-3xl"
      />

      <Container className="relative py-14 tablet:py-20 laptop:py-24">
        <motion.header
          className="mx-auto mb-10 max-w-2xl text-center laptop:mb-12"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            Celebrations & Cuisine
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="celebrations-heading"
            className="mt-4 font-display text-h1 text-dark text-balance"
          >
            Weddings, Gatherings & Fine Dining
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            Two signature experiences—celebration spaces and culinary hospitality—under one roof.
          </p>
        </motion.header>

        <div className="grid gap-6 laptop:grid-cols-2 laptop:gap-8">
          {cards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: luxuryEase,
              }}
              className={cn(
                "group overflow-hidden rounded-2xl border border-border/60 bg-white/70 shadow-medium backdrop-blur-md",
                "transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 hover:shadow-large hover-glass-reflection"
              )}
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-muted">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent"
                />
                <p className="absolute left-5 bottom-5 text-caption text-gold">
                  {card.eyebrow}
                </p>
              </div>
              <div className="p-6 tablet:p-8">
                <h3 className="font-display text-h3 text-dark">{card.title}</h3>
                <p className="mt-3 font-sans text-body leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="mt-6 inline-flex items-center font-sans text-small font-semibold text-gold-accent transition hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {card.cta}
                  <span aria-hidden className="ml-2">
                    →
                  </span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
