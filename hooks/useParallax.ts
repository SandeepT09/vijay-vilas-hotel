"use client";

import { useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

type ParallaxOptions = {
  /** Pixel distance at full scroll through the element */
  offset?: number;
  /** Scroll progress range mapped to parallax */
  inputRange?: [number, number];
};

/**
 * Soft parallax Y motion value bound to an element's scroll progress.
 * Attach `ref` to the section and `y` to a motion child.
 */
export function useParallax(options: ParallaxOptions = {}) {
  const { offset = 80, inputRange = [0, 1] as [number, number] } = options;
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y: MotionValue<number> = useTransform(
    scrollYProgress,
    inputRange,
    [-offset, offset]
  );

  return { ref, y, scrollYProgress };
}
