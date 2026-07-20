"use client";

import { AnimatePresence, motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { AmenityCard } from "@/components/home/amenities/AmenityCard";
import type { Amenity } from "@/lib/amenities";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AmenitiesGridProps = {
  items: Amenity[];
  activeId: number;
  onSelect: (amenity: Amenity) => void;
  className?: string;
};

/**
 * Desktop: stacked interactive cards.
 * Mobile: Embla swipeable cards.
 */
export function AmenitiesGrid({
  items,
  activeId,
  onSelect,
  className,
}: AmenitiesGridProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelectSlide = () => {
      const i = emblaApi.selectedScrollSnap();
      const item = items[i];
      if (item) onSelect(item);
    };
    emblaApi.on("select", onSelectSlide);
    return () => {
      emblaApi.off("select", onSelectSlide);
    };
  }, [emblaApi, items, onSelect]);

  // Sync carousel when filter changes
  useEffect(() => {
    emblaApi?.scrollTo(0);
  }, [items, emblaApi]);

  return (
    <div className={cn("w-full", className)}>
      {/* Mobile / tablet swipe */}
      <div className="laptop:hidden">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y gap-3">
            {items.map((amenity, index) => (
              <div
                key={amenity.id}
                className="min-w-0 flex-[0_0_85%] min-[425px]:flex-[0_0_70%] tablet:flex-[0_0_45%]"
              >
                <AmenityCard
                  amenity={amenity}
                  active={activeId === amenity.id}
                  onSelect={() => onSelect(amenity)}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-caption normal-case tracking-normal text-muted-foreground">
          Swipe to explore
        </p>
      </div>

      {/* Desktop grid */}
      <div className="hidden laptop:block">
        <AnimatePresence mode="popLayout">
          <motion.ul
            key={items.map((i) => i.id).join("-")}
            className="grid max-h-[560px] gap-3 overflow-y-auto pr-1 desktop:max-h-[620px]"
            role="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: luxuryEase }}
          >
            {items.map((amenity, index) => (
              <li key={amenity.id}>
                <AmenityCard
                  amenity={amenity}
                  active={activeId === amenity.id}
                  onSelect={() => onSelect(amenity)}
                  index={index}
                />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
