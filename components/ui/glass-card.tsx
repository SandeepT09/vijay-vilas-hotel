import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "aside" | "section";
  intensity?: "soft" | "strong";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
};

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6 tablet:p-8",
  lg: "p-8 tablet:p-10",
} as const;

/**
 * Frosted glass surface — overlays, feature panels, elevated content.
 */
export function GlassCard({
  children,
  className,
  as: Tag = "div",
  intensity = "soft",
  padding = "md",
  hover = false,
}: GlassCardProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border shadow-glass backdrop-blur-xl",
        intensity === "soft"
          ? "border-[var(--glass-border)] bg-[var(--glass-bg)]"
          : "border-gold/25 bg-[var(--glass-strong)] shadow-medium",
        hover && "hover-lift hover-glass-reflection transition-all duration-300",
        paddingMap[padding],
        className
      )}
    >
      {children}
    </Tag>
  );
}
