"use client";

import {
  BedDouble,
  Briefcase,
  Building2,
  Heart,
  PartyPopper,
  Sparkles,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import {
  ABOUT_EXPERIENCES,
  type ExperienceCardItem,
} from "@/lib/about";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<ExperienceCardItem["icon"], LucideIcon> = {
  bed: BedDouble,
  banquet: PartyPopper,
  dining: UtensilsCrossed,
  heart: Heart,
  briefcase: Briefcase,
  family: Users,
  sparkles: Sparkles,
  building: Building2,
};

/**
 * Signature experience cards — stagger reveal, soft lift hover.
 */
export function ExperienceCards() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-24 size-64 rounded-full bg-gold/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-24 laptop:py-28">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            03 · Signature Experiences
          </p>
          <h2 className="mt-4 font-display text-h2 text-dark text-balance">
            Crafted for every occasion
          </h2>
          <p className="mt-4 font-sans text-body text-muted-foreground">
            From quiet nights to grand celebrations—each experience is shaped
            with intention.
          </p>
        </motion.div>

        <motion.ul
          className="mt-12 grid gap-4 min-[425px]:grid-cols-2 laptop:grid-cols-4 laptop:gap-5"
          role="list"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8%" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.07, delayChildren: 0.1 },
            },
          }}
        >
          {ABOUT_EXPERIENCES.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.li
                key={item.id}
                variants={
                  reduceMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 22 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: luxuryEase },
                        },
                      }
                }
              >
                <article
                  className={cn(
                    "group h-full rounded-2xl border border-border/80 bg-[#F8F7F4]/70 p-5 shadow-soft",
                    "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "hover:-translate-y-1 hover:border-gold/30 hover:bg-white hover:shadow-medium"
                  )}
                >
                  <span className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-gold/12 text-gold-accent transition-colors group-hover:bg-gold/20">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-title text-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </div>
  );
}
