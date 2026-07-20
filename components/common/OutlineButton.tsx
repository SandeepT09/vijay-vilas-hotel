"use client";

import * as React from "react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import type { ComponentSize } from "@/types";

type OutlineButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ComponentSize;
  inverted?: boolean;
  href?: string;
};

/**
 * Secondary outline CTA — maps to design-system outline / inverted dark surface.
 */
export const OutlineButton = React.forwardRef<
  HTMLButtonElement,
  OutlineButtonProps
>(({ inverted, className, ...props }, ref) => (
  <LuxuryButton
    ref={ref}
    variant="outline"
    shimmer={false}
    className={
      inverted
        ? `border-white/40 text-white hover:border-gold hover:bg-gold/15 ${className ?? ""}`
        : className
    }
    {...props}
  />
));
OutlineButton.displayName = "OutlineButton";
