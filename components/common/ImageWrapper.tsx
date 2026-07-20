"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ImageWrapperProps } from "@/types";

/**
 * Optimized next/image wrapper with optional soft reveal mask.
 * Prefer this over raw Image for consistent luxury media treatment.
 */
export function ImageWrapper({
  src,
  alt,
  fill = false,
  width,
  height,
  priority = false,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px",
  quality = 85,
  reveal = true,
}: ImageWrapperProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-muted",
        fill && "h-full w-full",
        className
      )}
      initial={reveal && !reduceMotion ? { opacity: 0, y: 16 } : false}
      whileInView={reveal && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        priority={priority}
        quality={quality}
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
          "hover:scale-[1.03]",
          imageClassName
        )}
      />
    </motion.div>
  );
}
