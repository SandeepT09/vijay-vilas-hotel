"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getLayoutVariant, type GalleryItem } from "@/data/gallery";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GalleryGridProps = {
  items: GalleryItem[];
  onOpen: (item: GalleryItem) => void;
  className?: string;
};

type Block =
  | { kind: "magazine"; items: GalleryItem[] }
  | { kind: "masonry"; items: GalleryItem[] }
  | { kind: "banner"; item: GalleryItem }
  | { kind: "alternating"; items: GalleryItem[] };

/**
 * Sequential layout blocks from gallery array.
 * Every 6th image (1-based) becomes a full-width cinematic banner.
 */
function buildBlocks(items: GalleryItem[]): Block[] {
  if (items.length === 0) return [];
  const blocks: Block[] = [];
  let index = 0;
  let sectionCount = 0;

  if (items.length >= 3) {
    blocks.push({ kind: "magazine", items: items.slice(0, 3) });
    index = 3;
    sectionCount = 1;
  }

  while (index < items.length) {
    const chunk: GalleryItem[] = [];

    while (chunk.length < 5 && index < items.length) {
      if ((index + 1) % 6 === 0) {
        if (chunk.length) {
          blocks.push(
            sectionCount % 2 === 1 && chunk.length >= 2
              ? { kind: "alternating", items: [...chunk] }
              : { kind: "masonry", items: [...chunk] }
          );
          sectionCount += 1;
          chunk.length = 0;
        }
        blocks.push({ kind: "banner", item: items[index] });
        index += 1;
        break;
      }
      chunk.push(items[index]);
      index += 1;
    }

    if (chunk.length) {
      blocks.push(
        sectionCount % 2 === 1 && chunk.length >= 2
          ? { kind: "alternating", items: chunk }
          : { kind: "masonry", items: chunk }
      );
      sectionCount += 1;
    }
  }

  return blocks;
}

/**
 * Mixed cinematic layouts — magazine, masonry, alternating, panoramic banners.
 * Layout auto-adapts as `gallery` grows in data/gallery.ts.
 */
export function GalleryGrid({ items, onOpen, className }: GalleryGridProps) {
  const reduceMotion = useReducedMotion();
  const blocks = buildBlocks(items);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={items.map((i) => i.id).join("-")}
        className={cn("space-y-6 tablet:space-y-8", className)}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: luxuryEase }}
      >
        {blocks.map((block, bi) => {
          if (block.kind === "magazine") {
            return (
              <div
                key={`mag-${bi}`}
                className="grid gap-5 tablet:grid-cols-12 tablet:gap-6"
              >
                <GridTile
                  item={block.items[0]}
                  variant="large"
                  index={0}
                  onOpen={onOpen}
                  className="min-h-[280px] tablet:col-span-7 tablet:min-h-[440px]"
                />
                <div className="grid gap-5 tablet:col-span-5">
                  <GridTile
                    item={block.items[1]}
                    variant="tall"
                    index={1}
                    onOpen={onOpen}
                    className="min-h-[220px] tablet:min-h-[210px]"
                  />
                  <GridTile
                    item={block.items[2]}
                    variant="standard"
                    index={2}
                    onOpen={onOpen}
                    className="min-h-[200px] tablet:min-h-[210px]"
                  />
                </div>
              </div>
            );
          }

          if (block.kind === "banner") {
            return (
              <FeaturedBanner
                key={`banner-${block.item.id}-${bi}`}
                item={block.item}
                onOpen={onOpen}
              />
            );
          }

          if (block.kind === "alternating") {
            return (
              <div key={`alt-${bi}`} className="space-y-6 tablet:space-y-8">
                {block.items.map((item, ii) => {
                  const reverse = ii % 2 === 1;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => onOpen(item)}
                      aria-label={`View ${item.title}`}
                      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-8%" }}
                      transition={{ duration: 0.65, ease: luxuryEase }}
                      className={cn(
                        "group grid w-full overflow-hidden rounded-2xl border border-transparent bg-white/40 text-left shadow-medium backdrop-blur-sm",
                        "transition-all duration-500 hover:border-gold/35 hover:shadow-large hover-glass-reflection",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                        "tablet:grid-cols-2"
                      )}
                    >
                      <div
                        className={cn(
                          "relative aspect-[16/11] min-h-[220px] overflow-hidden tablet:aspect-auto tablet:min-h-[320px]",
                          reverse && "tablet:order-2"
                        )}
                      >
                        <Image
                          src={item.image}
                          alt={item.description}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          loading="lazy"
                          placeholder="blur"
                          blurDataURL={BLUR_DATA}
                        />
                      </div>
                      <div
                        className={cn(
                          "flex flex-col justify-center p-6 tablet:p-10",
                          reverse && "tablet:order-1"
                        )}
                      >
                        <p className="text-caption text-gold-accent">
                          {item.category}
                        </p>
                        <h3 className="mt-3 font-display text-h3 text-dark">
                          {item.title}
                        </h3>
                        <p className="mt-3 font-sans text-body leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            );
          }

          return (
            <div
              key={`mas-${bi}`}
              className="columns-1 gap-5 tablet:columns-2 tablet:gap-6 laptop:columns-3"
            >
              {block.items.map((item, ii) => (
                <GridTile
                  key={item.id}
                  item={item}
                  variant={getLayoutVariant(ii, item)}
                  index={ii}
                  onOpen={onOpen}
                  className="mb-5 break-inside-avoid tablet:mb-6"
                />
              ))}
            </div>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
}

type GridTileProps = {
  item: GalleryItem;
  variant: ReturnType<typeof getLayoutVariant>;
  index: number;
  onOpen: (item: GalleryItem) => void;
  className?: string;
};

function GridTile({ item, variant, index, onOpen, className }: GridTileProps) {
  const reduceMotion = useReducedMotion();
  const aspect =
    variant === "tall"
      ? "aspect-[3/4]"
      : variant === "wide" || variant === "large"
        ? "aspect-[16/11]"
        : variant === "feature"
          ? "aspect-[4/5]"
          : "aspect-[5/4]";

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`View ${item.title} — ${item.category}`}
      initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.03, 0.28),
        ease: luxuryEase,
      }}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-transparent bg-muted text-left shadow-medium",
        "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:border-gold/40 hover:shadow-large hover-glass-reflection",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        aspect,
        className
      )}
    >
      <Image
        src={item.image}
        alt={item.description}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        loading="lazy"
        placeholder="blur"
        blurDataURL={BLUR_DATA}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
      />
      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-caption text-gold">{item.category}</p>
        <h3 className="mt-1 font-display text-title text-white tablet:text-h4">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-2 font-sans text-small text-white/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          {item.description}
        </p>
      </div>
    </motion.button>
  );
}

type FeaturedBannerProps = {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
};

function FeaturedBanner({ item, onOpen }: FeaturedBannerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`Featured — ${item.title}`}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.75, ease: luxuryEase }}
      className={cn(
        "group relative block w-full overflow-hidden rounded-2xl border border-transparent text-left shadow-large",
        "aspect-[21/9] min-h-[240px] tablet:min-h-[340px] laptop:min-h-[440px]",
        "transition-all duration-500 hover:border-gold/40 hover-glass-reflection",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      )}
    >
      <Image
        src={item.image}
        alt={item.description}
        fill
        sizes="100vw"
        className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        loading="lazy"
        placeholder="blur"
        blurDataURL={BLUR_DATA}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-dark/75 via-dark/35 to-transparent"
      />
      <div className="absolute inset-0 flex items-end p-6 tablet:p-10 laptop:p-14">
        <div className="max-w-xl">
          <p className="text-caption text-gold">Featured · {item.category}</p>
          <h3 className="mt-3 font-display text-h2 text-white text-balance laptop:text-h1">
            {item.title}
          </h3>
          <p className="mt-3 font-sans text-body text-white/80">
            {item.description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

const BLUR_DATA =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjYiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjYiIGZpbGw9IiNGNEY3RjQiLz48L3N2Zz4=";
