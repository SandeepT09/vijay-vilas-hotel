"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, X } from "lucide-react";
import {
  TESTIMONIALS_COPY,
  VIDEO_TESTIMONIAL,
} from "@/data/testimonials";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type VideoReviewProps = {
  className?: string;
};

/**
 * Future-ready video testimonial placeholder with luxury play modal.
 */
export function VideoReview({ className }: VideoReviewProps) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.div
        className={cn("relative", className)}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: luxuryEase }}
      >
        <header className="mx-auto mb-8 max-w-2xl text-center">
          <p className="text-caption text-gold-accent">Video Stories</p>
          <h3 className="mt-3 font-display text-h2 text-dark text-balance">
            {TESTIMONIALS_COPY.videoTitle}
          </h3>
          <p className="mt-3 font-sans text-body text-muted-foreground">
            {TESTIMONIALS_COPY.videoSubtitle}
          </p>
        </header>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label="Play guest video testimonial"
          className={cn(
            "group relative block w-full overflow-hidden rounded-2xl border border-gold/20 text-left shadow-large",
            "aspect-[21/9] min-h-[220px] tablet:min-h-[320px]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
            "hover-glass-reflection"
          )}
        >
          <Image
            src={VIDEO_TESTIMONIAL.poster}
            alt="Video testimonial placeholder"
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/30 to-dark/20"
          />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="flex size-16 items-center justify-center rounded-full border border-gold/40 bg-gold/90 text-dark shadow-gold transition-transform duration-300 group-hover:scale-105 tablet:size-20">
              <Play className="size-7 fill-current tablet:size-8" aria-hidden />
            </span>
            <span className="text-caption text-gold">
              {VIDEO_TESTIMONIAL.durationLabel}
            </span>
            <span className="font-display text-h4 text-white">
              {VIDEO_TESTIMONIAL.title}
            </span>
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Guest video testimonial"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-dark/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              aria-label="Close video"
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" aria-hidden />
            </button>

            <motion.div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-dark shadow-large"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video bg-muted">
                {VIDEO_TESTIMONIAL.src ? (
                  <video
                    src={VIDEO_TESTIMONIAL.src}
                    controls
                    autoPlay
                    className="size-full object-cover"
                  >
                    <track kind="captions" />
                  </video>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                    <Image
                      src={VIDEO_TESTIMONIAL.poster}
                      alt=""
                      fill
                      className="object-cover opacity-40"
                    />
                    <div className="relative z-10">
                      <p className="font-display text-h3 text-white">
                        Video Coming Soon
                      </p>
                      <p className="mt-3 max-w-md font-sans text-body text-white/70">
                        Guest video stories will appear here. Add a stream URL
                        in `VIDEO_TESTIMONIAL.src` when ready.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
