"use client";

import { useEffect, useState } from "react";

type ScrollRevealOptions = {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
};

/**
 * Boolean in-view flag for CSS / Framer scroll reveals.
 */
export function useScrollReveal(options: ScrollRevealOptions = {}) {
  const { threshold = 0.2, rootMargin = "0px 0px -8% 0px", once = true } =
    options;
  const [ref, setRef] = useState<Element | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, once]);

  return { ref: setRef, inView };
}
