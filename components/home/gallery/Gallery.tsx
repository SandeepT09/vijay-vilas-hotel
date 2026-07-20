"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { Container } from "@/components/common/Container";
import { GalleryHero } from "@/components/home/gallery/GalleryHero";
import { GalleryFilters } from "@/components/home/gallery/GalleryFilters";
import { GalleryGrid } from "@/components/home/gallery/GalleryGrid";
import { GalleryHorizontal } from "@/components/home/gallery/GalleryHorizontal";
import { GalleryTimeline } from "@/components/home/gallery/GalleryTimeline";
import { GalleryQuote } from "@/components/home/gallery/GalleryQuote";
import {
  filterGallery,
  gallery,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

const GalleryLightbox = dynamic(
  () =>
    import("@/components/home/gallery/GalleryLightbox").then(
      (m) => m.GalleryLightbox
    ),
  { ssr: false }
);

/**
 * Journey Through Vijay Vilas — immersive photography exhibition.
 */
export function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeId, setActiveId] = useState<number | null>(null);

  const filtered = useMemo(
    () => filterGallery(gallery, category),
    [category]
  );

  const onOpen = useCallback((item: GalleryItem) => {
    setActiveId(item.id);
  }, []);

  const onClose = useCallback(() => setActiveId(null), []);

  const onNavigate = useCallback((id: number) => setActiveId(id), []);

  const onFilter = useCallback((next: GalleryCategory) => {
    setCategory(next);
  }, []);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-[#F8F7F4]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-32 size-[38rem] rounded-full bg-gold/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-[45%] size-[30rem] rounded-full bg-gold-accent/8 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-40 right-1/3 size-[24rem] rounded-full bg-gold/10 blur-3xl"
      />

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        <GalleryHero className="mb-12 laptop:mb-16" />

        <div className="mb-10 flex justify-center laptop:mb-12">
          <GalleryFilters active={category} onChange={onFilter} />
        </div>

        <GalleryGrid items={filtered} onOpen={onOpen} />
      </Container>

      <div className="relative pb-4">
        <GalleryHorizontal onOpen={onOpen} />
      </div>

      <Container className="relative py-20 tablet:py-28 laptop:py-32">
        <div className="mb-16 laptop:mb-20">
          <GalleryTimeline />
        </div>
        <GalleryQuote />
      </Container>

      <GalleryLightbox
        items={gallery}
        activeId={activeId}
        onClose={onClose}
        onNavigate={onNavigate}
      />    </section>
  );
}
