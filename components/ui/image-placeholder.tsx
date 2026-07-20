import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  className?: string;
  aspect?: "square" | "video" | "portrait" | "wide" | "auto";
  label?: string;
};

const aspectMap = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
  auto: "",
} as const;

export function ImagePlaceholder({
  className,
  aspect = "video",
  label = "Image",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/50 text-muted-foreground",
        aspectMap[aspect],
        className
      )}
    >
      <ImageIcon className="size-8 opacity-40" aria-hidden />
      <span className="text-caption normal-case tracking-normal">{label}</span>
    </div>
  );
}
