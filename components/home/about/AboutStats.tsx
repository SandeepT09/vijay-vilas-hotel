"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ABOUT_STATS } from "@/lib/about";
import { luxuryEase } from "@/lib/motion";

/**
 * Animated hospitality statistics — triggers once when visible.
 */
export function AboutStats() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-dark text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(199,169,107,0.18),transparent_55%)]"
      />

      <Container className="relative py-16 tablet:py-20 laptop:py-24">
        <motion.div
          className="mb-10 text-center laptop:mb-14"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: luxuryEase }}
        >
          <p className="text-caption text-gold">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            05 · By the Numbers
          </p>
          <h2 className="mt-4 font-display text-h3 text-white text-balance">
            Hospitality measured in moments
          </h2>
        </motion.div>

        <motion.ul
          className="grid grid-cols-2 gap-8 laptop:grid-cols-4 laptop:gap-6"
          role="list"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8%" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 0.05 },
            },
          }}
        >
          {ABOUT_STATS.map((stat) => (
            <motion.li
              key={stat.id}
              className="text-center"
              variants={
                reduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 18 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.55, ease: luxuryEase },
                      },
                    }
              }
            >
              <AnimatedCounter
                to={stat.value}
                suffix={stat.suffix}
                className="text-white"
              />
              <p className="mt-2 font-sans text-small tracking-wide text-white/55">
                {stat.label}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </div>
  );
}
