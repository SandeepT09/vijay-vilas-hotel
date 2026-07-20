import * as React from "react";
import { Loader2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import type { ComponentSize } from "@/types";

type LuxuryButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "size"
> &
  VariantProps<typeof buttonVariants> & {
    size?: ComponentSize | "icon";
    href?: string;
    loading?: boolean;
    shimmer?: boolean;
    leftIcon?: LucideIcon;
    rightIcon?: LucideIcon;
  };

/**
 * Design-system CTA — primary/secondary/outline/ghost/dark/gold,
 * loading, icons, optional shimmer, optional Link via `href`.
 */
export const LuxuryButton = React.forwardRef<
  HTMLButtonElement,
  LuxuryButtonProps
>(
  (
    {
      className,
      variant = "gold",
      size = "md",
      href,
      loading = false,
      shimmer = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const classes = cn(
      buttonVariants({ variant, size }),
      shimmer && "hover-gold-shine overflow-hidden",
      className
    );

    const content = (
      <>
        {loading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : LeftIcon ? (
          <LeftIcon className="size-4" aria-hidden />
        ) : null}
        <span className="relative z-10">{children}</span>
        {!loading && RightIcon ? (
          <RightIcon className="size-4" aria-hidden />
        ) : null}
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          className={cn(classes, isDisabled && "pointer-events-none opacity-50")}
          aria-disabled={isDisabled || undefined}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={classes}
        {...props}
      >
        {content}
      </button>
    );
  }
);
LuxuryButton.displayName = "LuxuryButton";
