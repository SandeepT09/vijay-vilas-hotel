"use client";

import { useReducedMotion } from "framer-motion";
import {
  fadeDown,
  fadeLeft,
  fadeRight,
  fadeUp,
  imageReveal,
  scaleIn,
  scrollReveal,
  textReveal,
  zoomIn,
  type MotionPreset,
  motionPresets,
} from "@/lib/motion";
import type { RevealDirection } from "@/types";

const directionMap = {
  up: fadeUp,
  down: fadeDown,
  left: fadeLeft,
  right: fadeRight,
  none: motionPresets.fadeIn,
} as const;

/**
 * Returns Framer Motion variants for a reveal direction,
 * or null when reduced motion is preferred.
 */
export function useRevealVariants(direction: RevealDirection = "up") {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;
  return directionMap[direction];
}

/**
 * Looks up a named motion preset from the design system.
 */
export function useMotionPreset(preset: MotionPreset) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;
  return motionPresets[preset];
}

export function useImageRevealVariants() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? null : imageReveal;
}

export function useTextRevealVariants() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? null : textReveal;
}

export function useScaleVariants() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? null : scaleIn;
}

export function useZoomVariants() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? null : zoomIn;
}

export function useScrollRevealVariants() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? null : scrollReveal;
}
