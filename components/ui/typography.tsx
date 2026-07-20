import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      "display-xl": "text-display-xl",
      "display-lg": "text-display-lg",
      h1: "text-h1",
      h2: "text-h2",
      h3: "text-h3",
      h4: "text-h4",
      title: "text-title",
      subtitle: "text-subtitle",
      "body-lg": "text-body-lg",
      body: "text-body",
      small: "text-small text-muted-foreground",
      caption: "text-caption text-muted-foreground",
      button: "text-button",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

const defaultElements = {
  "display-xl": "h1",
  "display-lg": "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  title: "h3",
  subtitle: "p",
  "body-lg": "p",
  body: "p",
  small: "p",
  caption: "span",
  button: "span",
} as const;

type TypographyProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof typographyVariants> & {
    as?: React.ElementType;
  };

export function Typography({
  className,
  variant = "body",
  as,
  ...props
}: TypographyProps) {
  const Tag = (as ??
    defaultElements[variant ?? "body"]) as React.ElementType;

  return (
    <Tag
      className={cn(typographyVariants({ variant }), className)}
      {...props}
    />
  );
}

export { typographyVariants };
