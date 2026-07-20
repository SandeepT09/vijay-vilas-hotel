"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useLenis } from "@/components/layout/SmoothScroll";
import { cn } from "@/lib/utils";

/**
 * Floating back-to-top with scroll progress ring.
 */
export function BackToTop() {
  const { scrollTo } = useLenis();
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setProgress(v);
      setVisible(v > 0.12);
    });
    return () => unsub();
  }, [scrollYProgress]);

  const size = 52;
  const stroke = 2;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollTo(0, { immediate: false, offset: 0 })}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          className={cn(
            "fixed bottom-6 right-4 z-50 flex size-[52px] items-center justify-center rounded-full",
            "border border-gold/40 bg-[#0E1116]/90 text-gold shadow-floating backdrop-blur-xl",
            "transition hover:bg-gold hover:text-dark",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
            "tablet:bottom-8 tablet:right-8 laptop:bottom-24"
          )}
        >
          <svg
            className="absolute inset-0 -rotate-90"
            width={size}
            height={size}
            aria-hidden
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={stroke}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="text-gold transition-[stroke-dashoffset] duration-150"
            />
          </svg>
          <ArrowUp className="relative size-4" aria-hidden />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
