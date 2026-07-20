import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
};

/**
 * Reusable section header — all copy via props (no hardcoded content).
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
  titleAs: Tag = "h2",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        action && "tablet:flex-row tablet:items-end tablet:justify-between",
        action && align === "center" && "tablet:flex-col tablet:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p className="mb-3 text-caption text-gold-accent">{eyebrow}</p>
        ) : null}
        <Tag className="text-h2 text-foreground">{title}</Tag>
        {description ? (
          <p className="mt-4 text-body-lg text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
