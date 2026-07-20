"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faqPreview } from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FAQPreviewProps = {
  className?: string;
};

/**
 * Expandable FAQ preview with link to full FAQ.
 */
export function FAQPreview({ className }: FAQPreviewProps) {
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(faqPreview[0]?.id ?? null);

  return (
    <div className={cn("relative", className)}>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-caption text-gold-accent">Questions</p>
          <h3 className="mt-2 font-display text-h3 text-dark">
            Frequently Asked
          </h3>
        </div>
        <a
          href="/faq"
          className={cn(
            "inline-flex items-center rounded-2xl border border-gold/30 bg-gold/10 px-4 py-2 font-sans text-small font-semibold text-dark",
            "transition hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          )}
        >
          View All FAQs
        </a>
      </header>

      <ul className="space-y-3" role="list">
        {faqPreview.map((item, index) => {
          const open = openId === item.id;
          return (
            <motion.li
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.04, 0.2),
                ease: luxuryEase,
              }}
              className="overflow-hidden rounded-2xl border border-border/70 bg-white/70 shadow-soft backdrop-blur-md"
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
                )}
              >
                <span className="font-display text-title text-dark">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-gold-accent transition-transform duration-300",
                    open && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    id={`faq-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: luxuryEase }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-border/50 px-5 py-4 font-sans text-body leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
