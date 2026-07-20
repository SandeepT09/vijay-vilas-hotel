import { cn, formatCurrency } from "@/lib/utils";

type PriceLabelProps = {
  amount: number;
  currency?: string;
  period?: string;
  originalAmount?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  compact?: boolean;
};

const sizeMap = {
  sm: "text-small",
  md: "text-subtitle",
  lg: "text-h4",
} as const;

export function PriceLabel({
  amount,
  currency = "INR",
  period,
  originalAmount,
  size = "md",
  className,
  compact,
}: PriceLabelProps) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      {originalAmount != null && originalAmount > amount ? (
        <span className="text-small text-muted-foreground line-through">
          {formatCurrency(originalAmount, { currency, compact })}
        </span>
      ) : null}
      <span className={cn("font-display font-medium text-foreground", sizeMap[size])}>
        {formatCurrency(amount, { currency, compact })}
      </span>
      {period ? (
        <span className="text-caption normal-case tracking-normal text-muted-foreground">
          {period}
        </span>
      ) : null}
    </div>
  );
}
