import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/ui/icon-button";

type CarouselControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  selectedIndex?: number;
  count?: number;
  onDot?: (index: number) => void;
  className?: string;
  /** Accessible label prefix */
  label?: string;
};

/**
 * Embla-agnostic carousel chrome — wire via callbacks.
 */
export function CarouselControls({
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  selectedIndex = 0,
  count = 0,
  onDot,
  className,
  label = "Carousel",
}: CarouselControlsProps) {
  return (
    <div
      className={cn("flex items-center gap-4", className)}
      role="group"
      aria-label={`${label} controls`}
    >
      <IconButton
        icon={ChevronLeft}
        aria-label={`Previous ${label.toLowerCase()} slide`}
        variant="outline"
        disabled={!canPrev}
        onClick={onPrev}
      />

      {count > 0 && onDot ? (
        <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === selectedIndex}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                i === selectedIndex
                  ? "w-6 bg-gold"
                  : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
              onClick={() => onDot(i)}
            />
          ))}
        </div>
      ) : null}

      <IconButton
        icon={ChevronRight}
        aria-label={`Next ${label.toLowerCase()} slide`}
        variant="outline"
        disabled={!canNext}
        onClick={onNext}
      />
    </div>
  );
}
