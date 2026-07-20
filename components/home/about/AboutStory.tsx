"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import {
  ABOUT_EYEBROW,
  ABOUT_HEADLINE,
  ABOUT_LOCATION,
  ABOUT_POSITIONING,
  ABOUT_QUOTE,
  ABOUT_STORY,
} from "@/lib/about";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, delay, ease: luxuryEase }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Brand story — positioning, narrative, quote, and location.
 */
export function AboutStory() {
  return (
    <div className="relative overflow-hidden bg-[#F8F7F4]">
      {/* Soft gold atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 size-[28rem] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 size-[22rem] rounded-full bg-gold-accent/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        <div className="grid gap-12 laptop:grid-cols-12 laptop:gap-10">
          <div className="laptop:col-span-5">
            <FadeUp>
              <p className="text-caption text-gold-accent">
                <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
                01 · {ABOUT_EYEBROW}
              </p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="mt-5 max-w-sm font-sans text-small tracking-[0.06em] text-muted-foreground uppercase">
                {ABOUT_POSITIONING}
              </p>
            </FadeUp>
            <FadeUp delay={0.14}>
              <h2 className="mt-6 max-w-md font-display text-h1 text-dark text-balance">
                {ABOUT_HEADLINE}
              </h2>
            </FadeUp>
            <FadeUp delay={0.22}>
              <div className="mt-8 h-px w-16 bg-gradient-to-r from-gold to-transparent" />
            </FadeUp>
            <FadeUp delay={0.28}>
              <blockquote className="mt-8 font-display text-h4 italic text-dark/80">
                “{ABOUT_QUOTE}”
              </blockquote>
            </FadeUp>
            <FadeUp delay={0.34}>
              <address className="mt-10 not-italic">
                <p className="text-caption text-gold-accent">Find us</p>
                <ul className="mt-2 space-y-1 font-sans text-small text-muted-foreground">
                  {ABOUT_LOCATION.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </address>
            </FadeUp>
          </div>

          <div className="laptop:col-span-6 laptop:col-start-7">
            <div className="space-y-6">
              {ABOUT_STORY.map((paragraph, i) => (
                <FadeUp key={i} delay={0.12 + i * 0.1}>
                  <p
                    className={cn(
                      "font-sans text-body-lg leading-relaxed text-text/80",
                      i === ABOUT_STORY.length - 1 &&
                        "font-medium text-dark"
                    )}
                  >
                    {paragraph}
                  </p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
