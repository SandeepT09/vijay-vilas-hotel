"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { RoomImage } from "@/lib/rooms";
import { cn } from "@/lib/utils";

type RoomCarouselProps = {
  images: RoomImage[];
  roomName: string;
  className?: string;
  /** Enable autoplay */
  autoplay?: boolean;
};

/**
 * Embla-powered room image carousel — swipe, drag, thumbs, counter, lightbox.
 */
export function RoomCarousel({
  images,
  roomName,
  className,
  autoplay = true,
}: RoomCarouselProps) {
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: false },
    autoplay
      ? [Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })]
      : []
  );

  const [thumbsRef, thumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const i = emblaApi.selectedScrollSnap();
    setSelected(i);
    thumbsApi?.scrollTo(i);
  }, [emblaApi, thumbsApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") emblaApi?.scrollNext();
      if (e.key === "ArrowLeft") emblaApi?.scrollPrev();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, emblaApi]);

  if (!images.length) return null;

  return (
    <div className={cn("relative", className)}>
      <div className="group relative overflow-hidden rounded-2xl bg-muted shadow-large">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {images.map((img, i) => (
              <div
                key={`${img.src}-${i}`}
                className="relative min-w-0 flex-[0_0_100%] aspect-[4/3] laptop:aspect-[16/11]"
              >
                <Image
                  src={img.src}
                  alt={img.alt || `${roomName} photo ${i + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between p-3">
          <button
            type="button"
            aria-label="Previous image"
            className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-dark/40 text-white backdrop-blur-md transition-colors hover:bg-dark/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => emblaApi?.scrollPrev()}
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-dark/40 text-white backdrop-blur-md transition-colors hover:bg-dark/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => emblaApi?.scrollNext()}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/20 bg-dark/45 px-3 py-1 font-sans text-[0.65rem] font-medium tracking-wide text-white backdrop-blur-md">
            {selected + 1} / {images.length}
          </span>
          <button
            type="button"
            aria-label="Open fullscreen gallery"
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-dark/45 text-white backdrop-blur-md transition-colors hover:bg-dark/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => setLightbox(true)}
          >
            <Maximize2 className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 overflow-hidden" ref={thumbsRef}>
          <div className="flex gap-2">
            {images.map((img, i) => (
              <button
                key={`thumb-${img.src}-${i}`}
                type="button"
                aria-label={`View image ${i + 1}`}
                aria-current={selected === i}
                className={cn(
                  "relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border transition-all",
                  selected === i
                    ? "border-gold ring-1 ring-gold/40"
                    : "border-transparent opacity-70 hover:opacity-100"
                )}
                onClick={() => emblaApi?.scrollTo(i)}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${roomName} gallery`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-dark/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Close gallery"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => setLightbox(false)}
          >
            <X className="size-5" />
          </button>
          <div className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl">
            <Image
              src={images[selected]?.src ?? images[0].src}
              alt={images[selected]?.alt ?? roomName}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3">
            <button
              type="button"
              aria-label="Previous"
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white"
              onClick={() => emblaApi?.scrollPrev()}
            >
              Prev
            </button>
            <span className="px-2 py-2 text-small text-white/70">
              {selected + 1} / {images.length}
            </span>
            <button
              type="button"
              aria-label="Next"
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white"
              onClick={() => emblaApi?.scrollNext()}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Alias for deliverable naming */
export { RoomCarousel as RoomGallery };
