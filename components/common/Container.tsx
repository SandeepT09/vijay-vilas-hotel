import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "main" | "header" | "footer";
  /** Constrain to content width (default) or allow full bleed */
  fullWidth?: boolean;
};

/**
 * Horizontal page container — 8px spacing system, responsive gutters,
 * max-width capped for desktop / ultra-wide readability.
 */
export function Container({
  children,
  className,
  as: Tag = "div",
  fullWidth = false,
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-4 tablet:px-6 laptop:px-8 desktop:px-10",
        !fullWidth && "max-w-[var(--container-max)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}
