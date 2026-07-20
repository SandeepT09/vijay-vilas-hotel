"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { SITE_NAME, SITE_LOCATION } from "@/lib/constants";
import { luxuryEase, motionDuration } from "@/lib/motion";
import { revealWordmark } from "@/lib/gsap";

const LOADING_DURATION_MS = 1800;

/**
 * Premium first-visit loading screen.
 * Soft gold progress + brand wordmark. Skipped on subsequent navigations.
 */
export function LoadingScreen() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const alreadyDone = sessionStorage.getItem("vv-loading-complete");
    if (alreadyDone === "true") {
      setVisible(false);
      window.dispatchEvent(new Event("vv:loading-complete"));
      return;
    }

    if (reduceMotion) {
      sessionStorage.setItem("vv-loading-complete", "true");
      setVisible(false);
      window.dispatchEvent(new Event("vv:loading-complete"));
      return;
    }

    revealWordmark(wordmarkRef.current);

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(elapsed / LOADING_DURATION_MS, 1);
      setProgress(next);

      if (next < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("vv-loading-complete", "true");
        setVisible(false);
        window.dispatchEvent(new Event("vv:loading-complete"));
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Vijay Vilas Luxury Hotel"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: motionDuration.page, ease: luxuryEase },
          }}
        >
          <motion.p
            className="mb-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold/70"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
          >
            {SITE_LOCATION}
          </motion.p>

          <h1
            ref={wordmarkRef}
            className="px-6 text-center font-display text-3xl font-medium tracking-tight text-white tablet:text-4xl laptop:text-5xl"
          >
            {SITE_NAME}
          </h1>

          <div
            className="mt-10 h-px w-40 overflow-hidden bg-white/10 tablet:w-56"
            aria-hidden
          >
            <motion.div
              className="h-full origin-left bg-gold"
              style={{ scaleX: progress }}
            />
          </div>

          <span className="sr-only">
            Loading {Math.round(progress * 100)} percent
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
