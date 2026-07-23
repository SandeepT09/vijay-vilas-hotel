"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { GalleryHorizontal } from "@/components/home/gallery/GalleryHorizontal";
import { GalleryLightbox } from "@/components/home/gallery/GalleryLightbox";
import { gallery, GALLERY_COPY, type GalleryItem } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";

/**
 * Homepage Gallery Preview — cinematic strip + lightbox.
 * Full exhibition: /gallery
 */
export function HomeGalleryPreview() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<number | null>(null);

  const onOpen = useCallback((item: GalleryItem) => {
    setActiveId(item.id);
  }, []);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />

      <Container className="relative pt-14 tablet:pt-20 laptop:pt-24">
        <motion.header
          className="mx-auto mb-8 max-w-2xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: luxuryEase }}
        >
          <p className="text-caption text-gold-accent">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
            {GALLERY_COPY.eyebrow}
            <span className="ml-3 inline-block h-px w-8 translate-y-[-0.2em] bg-gold align-middle" />
          </p>
          <h2
            id="gallery-heading"
            className="mt-4 font-display text-h1 text-dark text-balance"
          >
            {GALLERY_COPY.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body leading-relaxed text-muted-foreground">
            A glimpse of the spaces and moments that define Vijay Vilas.
          </p>
        </motion.header>
      </Container>

      <div className="relative pb-4">
        <GalleryHorizontal onOpen={onOpen} hideHeader />
      </div>

      <div className="relative bg-[#F8F7F4] pb-14 pt-8 text-center tablet:pb-16">
        <Link
          href="/gallery"
          className="inline-flex h-12 items-center justify-center rounded-2xl border border-gold/35 bg-gold/10 px-6 font-sans text-small font-semibold text-dark transition hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          View Full Gallery
        </Link>
      </div>

      <GalleryLightbox
        items={gallery}
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onNavigate={setActiveId}
      />
    </section>
  );
}
