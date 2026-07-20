"use client";

import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { cn } from "@/lib/utils";
import type { ComponentSize } from "@/types";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/components/ui/button";

type AnimatedButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "size"
> &
  VariantProps<typeof buttonVariants> & {
    size?: ComponentSize;
    href?: string;
    loading?: boolean;
    leftIcon?: LucideIcon;
    rightIcon?: LucideIcon;
  };

/**
 * Luxury button with gold shine + soft lift — for hero / primary moments.
 */
export const AnimatedButton = React.forwardRef<
  HTMLButtonElement,
  AnimatedButtonProps
>(({ className, ...props }, ref) => (
  <LuxuryButton
    ref={ref}
    shimmer
    className={cn("hover-lift", className)}
    {...props}
  />
));
AnimatedButton.displayName = "AnimatedButton";
