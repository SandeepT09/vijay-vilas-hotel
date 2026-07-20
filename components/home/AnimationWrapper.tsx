"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { luxuryEase } from "@/lib/motion";

type HeroAnimationWrapperProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "none";
  once?: boolean;
};

const directionOffset = {
  up: 28,
  down: -20,
  none: 0,
} as const;

/**
 * Hero-scoped reveal wrapper — elegant fade/slide, no bounce.
 */
export function HeroAnimationWrapper({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
}: HeroAnimationWrapperProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants = {
    hidden: { opacity: 0, y: directionOffset[direction] },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay, ease: luxuryEase },
    },
  };

  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      initial="hidden"
      animate="visible"
      viewport={once ? undefined : undefined}
    >
      {children}
    </motion.div>
  );
}

type HeroTextRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "p";
};

/**
 * Clip-path style line reveal for hero headlines.
 */
export function HeroTextReveal({
  children,
  className,
  delay = 0,
  as: Tag = "span",
}: HeroTextRevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[Tag];

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <span className="block overflow-hidden">
      <MotionTag
        className={cn("block", className)}
        initial={{ y: "110%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: luxuryEase }}
      >
        {children}
      </MotionTag>
    </span>
  );
}

export { HeroAnimationWrapper as AnimationWrapper };
