import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** Shared navigation link shape */
export type NavLink = {
  label: string;
  href: string;
};

/** Common size tokens used across buttons and interactive elements */
export type ComponentSize = "sm" | "md" | "lg";

/** Animation direction for reveal wrappers */
export type RevealDirection = "up" | "down" | "left" | "right" | "none";

/** Props shared by layout section primitives */
export type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article" | "aside";
  /** Adds vertical padding using the 8px spacing system */
  spacing?: "none" | "sm" | "md" | "lg" | "xl";
};

/** Image wrapper configuration */
export type ImageWrapperProps = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  quality?: number;
  /** Soft luxury reveal on mount / scroll */
  reveal?: boolean;
};

/** Field validation visual state */
export type FieldState = "default" | "error" | "success";

/** Shared form field chrome */
export type FieldMeta = {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  successMessage?: string;
  state?: FieldState;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  id?: string;
};

export type IconPosition = "left" | "right";

export type WithIcon = {
  icon?: LucideIcon;
  iconPosition?: IconPosition;
};

export type CardBaseProps = {
  className?: string;
  children?: ReactNode;
};

export type BadgeVariant =
  | "default"
  | "new"
  | "featured"
  | "popular"
  | "premium"
  | "luxury"
  | "limited";
