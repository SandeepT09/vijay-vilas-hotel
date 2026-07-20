import type { Metadata } from "next";
import { fontDisplay, fontSans } from "@/lib/fonts";
import { defaultMetadata } from "@/lib/metadata";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { JsonLd } from "@/components/seo/JsonLd";
import "@/styles/globals.css";

export const metadata: Metadata = defaultMetadata;

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1116" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/**
 * Global layout — Server Component.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontDisplay.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>

        <Providers>
          <Navbar />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
