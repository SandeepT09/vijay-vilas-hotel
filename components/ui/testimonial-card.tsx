import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";

type TestimonialCardProps = {
  quote: string;
  author: string;
  role?: string;
  avatar?: React.ReactNode;
  rating?: React.ReactNode;
  className?: string;
};

export function TestimonialCard({
  quote,
  author,
  role,
  avatar,
  rating,
  className,
}: TestimonialCardProps) {
  return (
    <GlassCard className={cn("flex h-full flex-col", className)} padding="lg">
      {rating ? <div className="mb-4">{rating}</div> : null}
      <blockquote className="flex-1 text-body-lg text-foreground">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <footer className="mt-6 flex items-center gap-3">
        {avatar}
        <div>
          <cite className="not-italic text-subtitle text-foreground">
            {author}
          </cite>
          {role ? (
            <p className="text-caption normal-case tracking-normal text-muted-foreground">
              {role}
            </p>
          ) : null}
        </div>
      </footer>
    </GlassCard>
  );
}
