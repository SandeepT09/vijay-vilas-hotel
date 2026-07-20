import { cn } from "@/lib/utils";

type DividerProps = {
  className?: string;
  orientation?: "horizontal" | "vertical";
  label?: string;
  /** Thin gold accent line */
  gold?: boolean;
};

export function Divider({
  className,
  orientation = "horizontal",
  label,
  gold = false,
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn(
          "h-full w-px shrink-0",
          gold ? "bg-gold/40" : "bg-border",
          className
        )}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn("flex items-center gap-4", className)}
      >
        <div className={cn("h-px flex-1", gold ? "bg-gold/40" : "bg-border")} />
        <span className="text-caption text-muted-foreground">{label}</span>
        <div className={cn("h-px flex-1", gold ? "bg-gold/40" : "bg-border")} />
      </div>
    );
  }

  return (
    <hr
      className={cn(
        "h-px w-full border-0",
        gold ? "bg-gold/40" : "bg-border",
        className
      )}
    />
  );
}
