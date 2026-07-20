import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { BadgeVariant } from "@/types";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 font-sans text-caption font-semibold",
  {
    variants: {
      variant: {
        default: "border-border bg-muted text-muted-foreground",
        new: "border-success/20 bg-success/10 text-success",
        featured: "border-gold/30 bg-gold/10 text-gold-accent",
        popular: "border-accent/25 bg-accent/10 text-accent",
        premium: "border-secondary/20 bg-secondary text-white",
        luxury: "border-gold/40 bg-gold text-dark",
        limited: "border-destructive/25 bg-destructive/10 text-destructive",
      } satisfies Record<BadgeVariant, string>,
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

/** Semantic aliases for clarity at call sites */
function LuxuryBadge(props: BadgeProps) {
  return <Badge variant={props.variant ?? "luxury"} {...props} />;
}

export { Badge, LuxuryBadge, badgeVariants };
