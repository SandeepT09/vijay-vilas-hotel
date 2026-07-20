/**
 * GSAP helpers — use only for signature storytelling moments.
 * Prefer Framer Motion for UI chrome, cards, and filters.
 */

import gsap from "gsap";

export { gsap };

/**
 * Soft clip-path image reveal — call from a useLayoutEffect with reduced-motion guard.
 */
export function revealImageMask(
  el: HTMLElement | null,
  options?: { duration?: number; delay?: number }
) {
  if (!el || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(el, { clearProps: "all", opacity: 1 });
    return;
  }

  gsap.fromTo(
    el,
    { clipPath: "inset(8% 8% 8% 8%)", scale: 1.06, opacity: 0.85 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1,
      opacity: 1,
      duration: options?.duration ?? 1.15,
      delay: options?.delay ?? 0,
      ease: "power3.out",
    }
  );
}

/**
 * Luxury wordmark entrance for loading / hero moments.
 */
export function revealWordmark(el: HTMLElement | null) {
  if (!el || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.fromTo(
    el,
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
  );
}
