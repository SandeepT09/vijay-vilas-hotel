"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryLightboxProps = {
  items: GalleryItem[];
  activeId: number | null;
  onClose: () => void;
  onNavigate: (id: number) => void;
};

/**
 * Fullscreen cinematic lightbox — keyboard, swipe, zoom, captions.
 */
export function GalleryLightbox({
  items,
  activeId,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const index = items.findIndex((i) => i.id === activeId);
  const item = index >= 0 ? items[index] : null;
  const open = Boolean(item);

  const goPrev = useCallback(() => {
    if (!items.length || index < 0) return;
    const prev = items[(index - 1 + items.length) % items.length];
    setZoom(1);
    onNavigate(prev.id);
  }, [index, items, onNavigate]);

  const goNext = useCallback(() => {
    if (!items.length || index < 0) return;
    const next = items[(index + 1) % items.length];
    setZoom(1);
    onNavigate(next.id);
  }, [index, items, onNavigate]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.25, 2.5));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.25, 1));
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, goPrev, goNext]);

  useEffect(() => {
    setZoom(1);
  }, [activeId]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 56) {
      if (delta > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {open && item ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[80] flex flex-col bg-dark/95 backdrop-blur-md"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: luxuryEase }}
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between gap-4 px-4 py-4 tablet:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-sans text-small text-white/70">
              {index + 1} / {items.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(z - 0.25, 1))}
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ZoomOut className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(z + 0.25, 2.5))}
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ZoomIn className="size-4" aria-hidden />
              </button>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close gallery lightbox"
                onClick={onClose}
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 tablet:px-12"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              type="button"
              aria-label="Previous image"
              onClick={goPrev}
              className="absolute left-2 z-10 hidden size-12 items-center justify-center rounded-full border border-white/15 bg-dark/40 text-white backdrop-blur-md transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold tablet:flex"
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={goNext}
              className="absolute right-2 z-10 hidden size-12 items-center justify-center rounded-full border border-white/15 bg-dark/40 text-white backdrop-blur-md transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold tablet:flex"
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                className="relative h-[62vh] w-full max-w-6xl overflow-hidden rounded-2xl tablet:h-[70vh]"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.4, ease: luxuryEase }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-300 ease-out"
                  style={{ transform: `scale(${zoom})` }}
                >
                  <Image
                    src={item.image}
                    alt={item.description}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="mx-auto w-full max-w-3xl px-4 pb-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-caption text-gold">{item.category}</p>
            <h3 id={titleId} className="mt-2 font-display text-h3 text-white">
              {item.title}
            </h3>
            <p className="mt-2 font-sans text-body text-white/70">
              {item.description}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
