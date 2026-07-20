"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import type { RevealDirection } from "@/types";

type AnimationWrapperProps = {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  /** Stagger children automatically */
  stagger?: boolean;
  staggerDelay?: number;
  once?: boolean;
  as?: "div" | "span" | "li" | "article" | "section";
};

const directionOffset: Record<
  RevealDirection,
  { x: number; y: number }
> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Elegant fade / slide / stagger reveal wrapper.
 * No bounce — Apple-like ease only. Respects prefers-reduced-motion.
 */
export function AnimationWrapper({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.7,
  stagger = false,
  staggerDelay = 0.08,
  once = true,
  as = "div",
}: AnimationWrapperProps) {
  const reduceMotion = useReducedMotion();
  const offset = directionOffset[direction];
  const MotionTag = motion[as];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger ? staggerDelay : 0,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay: stagger ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (stagger) {
    return (
      <MotionTag
        className={cn(className)}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-10%" }}
      >
        {Array.isArray(children) ? (
          children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        ) : (
          <motion.div variants={itemVariants}>{children}</motion.div>
        )}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={cn(className)}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10%" }}
    >
      {children}
    </MotionTag>
  );
}

/** Text clip-path style reveal for headlines */
export function TextReveal({
  children,
  className,
  delay = 0,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[Tag];

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <span className="inline-block overflow-hidden align-top">
      <MotionTag
        className={cn("inline-block", className)}
        initial={{ y: "110%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </MotionTag>
    </span>
  );
}
