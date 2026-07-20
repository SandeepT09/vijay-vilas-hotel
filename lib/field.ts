import { cva } from "class-variance-authority";

/**
 * Shared field chrome — used by Input, Textarea, Select, Search, Phone, etc.
 */
export const fieldVariants = cva(
  [
    "flex w-full rounded-2xl border bg-[var(--field-bg)] font-sans text-body text-foreground",
    "shadow-soft transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "placeholder:text-[var(--field-placeholder)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      state: {
        default: "border-[var(--field-border)] focus-visible:border-gold/50",
        error:
          "border-[var(--field-error)] focus-visible:ring-[var(--field-error)]",
        success:
          "border-[var(--field-success)] focus-visible:ring-[var(--field-success)]",
      },
      fieldSize: {
        sm: "h-10 px-3 text-small",
        md: "h-12 px-4",
        lg: "h-14 px-5 text-body-lg",
      },
    },
    defaultVariants: {
      state: "default",
      fieldSize: "md",
    },
  }
);

export const labelClassName =
  "mb-2 block font-sans text-small font-medium text-foreground";

export const helperClassName = "mt-2 text-caption normal-case tracking-normal text-muted-foreground";

export const errorClassName = "mt-2 text-small text-destructive";

export const successClassName = "mt-2 text-small text-success";
