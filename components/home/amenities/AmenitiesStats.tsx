"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { AMENITY_STATS } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";

/**
 * Amenities statistics strip with animated counters.
 */
export function AmenitiesStats() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative border-t border-border/60 bg-white/60">
      <Container className="py-12 tablet:py-14">
        <motion.ul
          className="grid grid-cols-2 gap-8 laptop:grid-cols-4"
          role="list"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8%" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.05 },
            },
          }}
        >
          {AMENITY_STATS.map((stat) => (
            <motion.li
              key={stat.id}
              className="text-center"
              variants={
                reduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 14 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, ease: luxuryEase },
                      },
                    }
              }
            >
              <AnimatedCounter
                to={stat.value}
                suffix={stat.suffix}
                className="text-dark"
              />
              <p className="mt-2 font-sans text-small text-muted-foreground">
                {stat.label}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </div>
  );
}
