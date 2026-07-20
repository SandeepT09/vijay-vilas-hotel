import Image from "next/image";
import { cn } from "@/lib/utils";

type RestaurantCardProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  meta?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export function RestaurantCard({
  imageSrc,
  imageAlt,
  title,
  meta,
  description,
  action,
  className,
}: RestaurantCardProps) {
  return (
    <article
      className={cn(
        "group grid overflow-hidden rounded-2xl border border-border bg-card shadow-soft tablet:grid-cols-2",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted tablet:aspect-auto tablet:min-h-[280px]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-col justify-center gap-3 p-6 tablet:p-8">
        {meta ? <p className="text-caption text-gold-accent">{meta}</p> : null}
        <h3 className="text-h4 text-card-foreground">{title}</h3>
        {description ? (
          <p className="text-small text-muted-foreground">{description}</p>
        ) : null}
        {action ? <div className="mt-4">{action}</div> : null}
      </div>
    </article>
  );
}
