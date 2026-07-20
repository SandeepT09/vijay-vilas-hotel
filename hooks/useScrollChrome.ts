"use client";

import { useEffect, useRef, useState } from "react";

export type ScrollDirection = "up" | "down" | null;

type ScrollChromeState = {
  /** Past the small threshold — glass / shrink styles */
  scrolled: boolean;
  /** Current scroll direction */
  direction: ScrollDirection;
  /** Chrome should be visible (hide on down, show on up) */
  visible: boolean;
  /** Absolute scroll position */
  y: number;
};

/**
 * Tracks scroll position + direction for floating nav / top bar chrome.
 * Uses rAF throttling to avoid unnecessary re-renders.
 */
export function useScrollChrome(threshold = 24): ScrollChromeState {
  const [state, setState] = useState<ScrollChromeState>({
    scrolled: false,
    direction: null,
    visible: true,
    y: 0,
  });

  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      const scrolled = y > threshold;

      let direction: ScrollDirection = null;
      let visible = true;

      if (y < threshold) {
        visible = true;
        direction = null;
      } else if (Math.abs(delta) > 4) {
        direction = delta > 0 ? "down" : "up";
        visible = direction === "up";
      } else {
        // Keep previous visibility when delta is tiny
        setState((prev) => ({
          ...prev,
          scrolled,
          y,
        }));
        ticking.current = false;
        return;
      }

      lastY.current = y;
      setState({ scrolled, direction, visible, y });
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return state;
}
