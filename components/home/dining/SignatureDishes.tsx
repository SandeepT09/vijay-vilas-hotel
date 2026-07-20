"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { signatureDishes } from "@/lib/dining";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SignatureDishesProps = {
  className?: string;
};

/**
 * Signature cuisine showcase — elegant placeholders, no prices.
 */
export function SignatureDishes({ className }: SignatureDishesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-caption text-gold-accent">Signature Flavours</p>
        <h3 className="mt-3 font-display text-h2 text-dark text-balance">
          A Menu of Memories
        </h3>
        <p className="mt-3 font-sans text-body text-muted-foreground">
          From regional classics to refined international plates—each dish is composed with care.
        </p>
      </header>

      <ul
        className="grid gap-5 tablet:grid-cols-2 laptop:grid-cols-3"
        role="list"
      >
        {signatureDishes.map((dish, index) => (
          <motion.li
            key={dish.id}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{
              duration: 0.55,
              delay: Math.min(index * 0.05, 0.3),
              ease: luxuryEase,
            }}
            className={cn(
              "group overflow-hidden rounded-2xl border border-border/70 bg-white/70 shadow-soft backdrop-blur-md",
              "transition-all duration-300 hover:-translate-y-1 hover:border-gold/35 hover:shadow-medium hover-glass-reflection"
            )}
          >
            <div className="relative aspect-[16/11] overflow-hidden bg-muted">
              <Image
                src={dish.image}
                alt={dish.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full border border-gold/30 bg-white/85 px-3 py-1 text-caption text-gold-accent backdrop-blur-md">
                {dish.cuisine}
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-display text-title text-dark">{dish.title}</h4>
              <p className="mt-2 font-sans text-small leading-relaxed text-muted-foreground">
                {dish.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
