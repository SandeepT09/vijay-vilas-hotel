"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { ABOUT_PHILOSOPHY } from "@/lib/about";
import { luxuryEase } from "@/lib/motion";

/**
 * Hotel philosophy — calm ivory panel with gold accent.
 */
export function AboutPhilosophy() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-[#FBF9F4]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/8 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-24 laptop:py-28">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.8, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            02 · Philosophy
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2 className="mt-5 font-display text-h2 text-dark">
            {ABOUT_PHILOSOPHY.title}
          </h2>
          <div className="mx-auto mt-6 h-px w-12 bg-gold/50" aria-hidden />

          <div className="mt-8 space-y-5">
            {ABOUT_PHILOSOPHY.paragraphs.map((p) => (
              <p
                key={p}
                className="font-sans text-body-lg leading-relaxed text-text/75"
              >
                {p}
              </p>
            ))}
          </div>

          <p className="mt-10 font-display text-h4 text-dark text-balance">
            At Vijay Vilas, our philosophy is simple:
          </p>
          <p className="mt-4 font-sans text-subtitle font-medium tracking-wide text-gold-accent">
            {ABOUT_PHILOSOPHY.highlight}
          </p>
        </motion.div>
      </Container>
    </div>
  );
}
