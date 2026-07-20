import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class names with conflict resolution.
 * Prefer this over string concatenation for all component className props.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Truncates a string to `max` characters with an ellipsis.
 */
export function truncate(value: string, max = 120): string {
  if (!value) return "";
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

/**
 * Formats a number as INR currency by default (Indian luxury hospitality).
 */
export function formatCurrency(
  amount: number,
  options: {
    currency?: string;
    locale?: string;
    compact?: boolean;
  } = {}
): string {
  const { currency = "INR", locale = "en-IN", compact = false } = options;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: compact ? 0 : 0,
    notation: compact ? "compact" : "standard",
  }).format(amount);
}

/**
 * Formats a Date or ISO string for display.
 */
export function formatDate(
  value: Date | string | number,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
  locale = "en-IN"
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale, options).format(date);
}

/**
 * Formats an Indian phone number for display.
 * Accepts digits with or without +91 / leading 0.
 */
export function formatPhone(
  value: string,
  options: { withCountryCode?: boolean } = {}
): string {
  const digits = value.replace(/\D/g, "");
  const { withCountryCode = true } = options;

  let local = digits;
  if (local.startsWith("91") && local.length > 10) {
    local = local.slice(-10);
  }
  if (local.startsWith("0") && local.length === 11) {
    local = local.slice(1);
  }

  if (local.length !== 10) {
    return value.trim();
  }

  const grouped = `${local.slice(0, 5)} ${local.slice(5)}`;
  return withCountryCode ? `+91 ${grouped}` : grouped;
}

/**
 * Strips a phone string to digits only (for storage / WhatsApp links).
 */
export function normalizePhone(value: string): string {
  return value.replace(/\D/g, "");
}
