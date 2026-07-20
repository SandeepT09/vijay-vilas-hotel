"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { GoogleReviewSummary } from "@/components/home/testimonials/GoogleReviewSummary";
import { trustMetrics } from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TrustMetricsProps = {
  className?: string;
};

/**
 * Google summary + animated trust counters.
 */
export function TrustMetrics({ className }: TrustMetricsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("space-y-8", className)}>
      <GoogleReviewSummary />

      <motion.ul
        className="grid grid-cols-2 gap-6 laptop:grid-cols-5"
        role="list"
        aria-label="Trust metrics"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-8%" }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.07, delayChildren: 0.05 },
          },
        }}
      >
        {trustMetrics.map((metric) => (
          <motion.li
            key={metric.id}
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
              to={metric.value}
              suffix={metric.suffix}
              className="text-dark"
            />
            <p className="mt-2 font-sans text-small text-muted-foreground">
              {metric.label}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
