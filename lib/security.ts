/**
 * Form security helpers — honeypot + future rate-limit / Turnstile hooks.
 */

/** Field name bots typically fill; keep empty for humans */
export const HONEYPOT_FIELD = "companyWebsite" as const;

/**
 * Placeholder for server-side rate limiting when API routes land.
 * Example: Upstash Redis / Vercel KV sliding window per IP.
 */
export const RATE_LIMIT_PLACEHOLDER = {
  windowMs: 60_000,
  maxRequests: 8,
  note: "Wire to /api when backend exists",
} as const;

/**
 * Placeholder for Cloudflare Turnstile / hCaptcha site keys.
 */
export const CAPTCHA_PLACEHOLDER = {
  enabled: false,
  siteKeyEnv: "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  secretEnv: "TURNSTILE_SECRET_KEY",
} as const;

export function isHoneypotTripped(value?: string | null): boolean {
  return Boolean(value && value.trim().length > 0);
}
