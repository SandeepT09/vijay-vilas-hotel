import Image from "next/image";
import { cn } from "@/lib/utils";

type ExperienceCardProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  className?: string;
  href?: string;
};

export function ExperienceCard({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  className,
}: ExperienceCardProps) {
  return (
    <article
      className={cn(
        "group relative aspect-[3/4] overflow-hidden rounded-2xl bg-dark shadow-medium",
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/25 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-6">
        {subtitle ? (
          <p className="mb-2 text-caption text-gold">{subtitle}</p>
        ) : null}
        <h3 className="text-h4 text-white">{title}</h3>
      </div>
    </article>
  );
}
