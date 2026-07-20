import { cn } from "@/lib/utils";
import type { SectionProps } from "@/types";
import { Container } from "./Container";

const spacingMap = {
  none: "",
  sm: "py-10 tablet:py-12",
  md: "py-16 tablet:py-20 laptop:py-24",
  lg: "py-20 tablet:py-28 laptop:py-32",
  xl: "py-24 tablet:py-32 laptop:py-40",
} as const;

type Props = SectionProps & {
  /** Wrap children in Container (default true) */
  contained?: boolean;
  containerClassName?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

/**
 * Semantic page section with consistent vertical rhythm (8px system).
 * Use as the outer wrapper for every homepage / interior content block.
 */
export function Section({
  id,
  children,
  className,
  as: Tag = "section",
  spacing = "md",
  contained = true,
  containerClassName,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: Props) {
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn("relative w-full", spacingMap[spacing], className)}
    >
      {contained ? (
        <Container className={containerClassName}>{children}</Container>
      ) : (
        children
      )}
    </Tag>
  );
}
