import { cn } from "@/lib/utils";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "text" | "circular" | "rectangular" | "card";
};

export function Skeleton({
  className,
  variant = "rectangular",
  ...props
}: SkeletonProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading"
      className={cn(
        "animate-pulse bg-muted",
        variant === "text" && "h-4 w-full rounded-md",
        variant === "circular" && "size-10 rounded-full",
        variant === "rectangular" && "h-24 w-full rounded-2xl",
        variant === "card" && "h-64 w-full rounded-2xl",
        className
      )}
      {...props}
    />
  );
}
