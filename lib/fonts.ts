import { Inter, Playfair_Display } from "next/font/google";

/**
 * Typography system
 * - Playfair Display → headings (editorial luxury)
 * - Inter → body & UI
 * - Inter SemiBold → buttons (applied via font-semibold)
 *
 * CSS variables are intentionally distinct from Tailwind theme tokens
 * to avoid circular references in @theme.
 */

export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fontDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});
