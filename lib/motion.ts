import type { Transition, Variants } from "framer-motion";

/** Shared luxury easing — Apple-like, never bounce */
export const luxuryEase = [0.22, 1, 0.36, 1] as const;

/** Semantic duration scale — use these instead of magic numbers */
export const motionDuration = {
  /** UI chrome, filters, toggles */
  ui: 0.35,
  /** Cards, list items */
  card: 0.5,
  /** Section headers, mid reveals */
  reveal: 0.7,
  /** Heroes, philosophy, large quotes */
  hero: 0.85,
  /** Media / image crossfades */
  media: 1,
  /** Page transitions / loading exit */
  page: 0.7,
} as const;

export const luxuryTransition: Transition = {
  duration: motionDuration.reveal,
  ease: luxuryEase,
};

export const fastTransition: Transition = {
  duration: motionDuration.ui,
  ease: luxuryEase,
};

export const cardTransition: Transition = {
  duration: motionDuration.card,
  ease: luxuryEase,
};

export const heroTransition: Transition = {
  duration: motionDuration.hero,
  ease: luxuryEase,
};

export const mediaTransition: Transition = {
  duration: motionDuration.media,
  ease: luxuryEase,
};

/** Lenis scroll duration (seconds) — keep aligned with luxury feel */
export const lenisDuration = 1.2;

/* -------------------------------------------------------------------------- */
/* Directional fades                                                          */
/* -------------------------------------------------------------------------- */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: luxuryTransition,
  },
  exit: { opacity: 0, y: 12, transition: fastTransition },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: luxuryTransition,
  },
  exit: { opacity: 0, y: -12, transition: fastTransition },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: luxuryTransition,
  },
  exit: { opacity: 0, x: 12, transition: fastTransition },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: luxuryTransition,
  },
  exit: { opacity: 0, x: -12, transition: fastTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: luxuryTransition },
  exit: { opacity: 0, transition: fastTransition },
};

/* -------------------------------------------------------------------------- */
/* Scale / Zoom                                                               */
/* -------------------------------------------------------------------------- */

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: luxuryTransition,
  },
  exit: { opacity: 0, scale: 0.98, transition: fastTransition },
};

export const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: heroTransition,
  },
};

/* -------------------------------------------------------------------------- */
/* Media & typography reveals                                                 */
/* -------------------------------------------------------------------------- */

export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: mediaTransition,
  },
};

export const textReveal: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: heroTransition,
  },
};

/* -------------------------------------------------------------------------- */
/* Stagger containers                                                         */
/* -------------------------------------------------------------------------- */

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: luxuryTransition,
  },
};

/** Factory for custom stagger timing */
export function createStagger(
  staggerChildren = 0.08,
  delayChildren = 0
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Scroll / parallax helpers                                                  */
/* -------------------------------------------------------------------------- */

export const scrollReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: luxuryEase },
  },
};

/** Soft parallax Y offset — pair with useScroll / useTransform */
export function parallaxY(distance = 80) {
  return { y: distance };
}

export const motionPresets = {
  fadeUp,
  fadeDown,
  fadeLeft,
  fadeRight,
  fadeIn,
  scaleIn,
  zoomIn,
  imageReveal,
  textReveal,
  staggerContainer,
  staggerItem,
  scrollReveal,
} as const;

export type MotionPreset = keyof typeof motionPresets;
