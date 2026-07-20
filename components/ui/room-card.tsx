import Image from "next/image";
import { cn } from "@/lib/utils";

type RoomCardProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  meta?: string;
  description?: string;
  badge?: React.ReactNode;
  price?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  priority?: boolean;
};

/**
 * Prop-driven room card shell — no hardcoded hotel content.
 */
export function RoomCard({
  imageSrc,
  imageAlt,
  title,
  meta,
  description,
  badge,
  price,
  action,
  className,
  priority,
}: RoomCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        {badge ? (
          <div className="absolute left-4 top-4 z-10">{badge}</div>
        ) : null}
      </div>
      <div className="flex flex-col gap-3 p-6">
        {meta ? (
          <p className="text-caption text-gold-accent">{meta}</p>
        ) : null}
        <h3 className="text-title text-card-foreground">{title}</h3>
        {description ? (
          <p className="text-small text-muted-foreground">{description}</p>
        ) : null}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          {price}
          {action}
        </div>
      </div>
    </article>
  );
}
