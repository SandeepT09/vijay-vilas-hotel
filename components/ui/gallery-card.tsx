import Image from "next/image";
import { cn } from "@/lib/utils";

type GalleryCardProps = {
  imageSrc: string;
  imageAlt: string;
  caption?: string;
  aspect?: "square" | "video" | "portrait" | "wide";
  className?: string;
  priority?: boolean;
};

const aspectMap = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
} as const;

export function GalleryCard({
  imageSrc,
  imageAlt,
  caption,
  aspect = "square",
  className,
  priority,
}: GalleryCardProps) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-muted shadow-soft",
        aspectMap[aspect],
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
      {caption ? (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/70 to-transparent p-4 text-small text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
