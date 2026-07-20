"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type AnimatedCounterOptions = {
  from?: number;
  to: number;
  duration?: number;
  decimals?: number;
  /** Start when element enters viewport */
  startOnView?: boolean;
};

/**
 * Elegant count-up for stats — no bounce, ease-out only.
 */
export function useAnimatedCounter({
  from = 0,
  to,
  duration = 1600,
  decimals = 0,
  startOnView = true,
}: AnimatedCounterOptions) {
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(from);
  const [started, setStarted] = useState(!startOnView);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!startOnView) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!started) return;

    if (reduceMotion) {
      setValue(to);
      return;
    }

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = from + (to - from) * eased;
      setValue(Number(next.toFixed(decimals)));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, from, to, duration, decimals, reduceMotion]);

  return { ref, value, started };
}
