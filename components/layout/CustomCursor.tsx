"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/**
 * Soft gold dual-ring custom cursor — desktop only.
 * Uses motion values (no React re-render per mousemove).
 * Hidden over inputs / reduced motion / touch.
 */
export function CustomCursor() {
  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [overField, setOverField] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.35 });
  const dotX = useSpring(x, { stiffness: 520, damping: 36, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 520, damping: 36, mass: 0.2 });

  useEffect(() => {
    if (!isDesktop || reduceMotion) {
      document.documentElement.removeAttribute("data-custom-cursor");
      return;
    }

    document.documentElement.setAttribute("data-custom-cursor", "true");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const field = target.closest("input, textarea, select, [contenteditable='true']");
      setOverField(Boolean(field));
      const interactive = target.closest(
        "a, button, [role='button'], label, [data-cursor='hover']"
      );
      setHovering(Boolean(interactive) && !field);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.removeAttribute("data-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [isDesktop, reduceMotion, x, y]);

  if (!isDesktop || reduceMotion) return null;

  const show = visible && !overField;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 z-[9990] hidden laptop:block",
        !show && "opacity-0"
      )}
    >
      <motion.div
        className="absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/50"
        style={{ x: springX, y: springY }}
        animate={{
          scale: hovering ? 1.45 : 1,
          opacity: show ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: hovering ? 0.5 : 1,
          opacity: show ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
