"use client";

import { Container } from "@/components/common/Container";
import { FooterBrand } from "@/components/layout/footer/FooterBrand";
import { FooterLinks } from "@/components/layout/footer/FooterLinks";
import { FooterContact } from "@/components/layout/footer/FooterContact";
import { FooterNewsletter } from "@/components/layout/footer/FooterNewsletter";
import { FooterBottom } from "@/components/layout/footer/FooterBottom";
import { FooterCTA } from "@/components/layout/footer/FooterCTA";
import { BackToTop } from "@/components/layout/footer/BackToTop";
import { QuickContactBar } from "@/components/layout/footer/QuickContactBar";
import { cn } from "@/lib/utils";

/**
 * Luxury Footer Experience — unforgettable site closing.
 */
export function Footer() {
  return (
    <>
      <FooterCTA />

      <footer
        role="contentinfo"
        className="relative mt-auto overflow-hidden bg-[#0E1116] text-white"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 0%, rgba(201,162,39,0.12), transparent 40%), radial-gradient(circle at 90% 80%, rgba(201,162,39,0.08), transparent 35%), repeating-linear-gradient(0deg, transparent, transparent 32px, rgba(255,255,255,0.015) 33px)",
          }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {[12, 28, 45, 62, 78, 88].map((left, i) => (
            <span
              key={left}
              className={cn(
                "absolute size-1 rounded-full bg-gold/30 blur-[1px] animate-pulse"
              )}
              style={{
                left: `${left}%`,
                top: `${18 + (i % 4) * 18}%`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>

        <Container className="relative py-16 tablet:py-20 laptop:py-24">
          <div
            aria-hidden
            className="mb-12 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />

          <div className="grid gap-12 tablet:grid-cols-2 laptop:grid-cols-12 laptop:gap-10">
            <div className="laptop:col-span-3">
              <FooterBrand />
            </div>
            <div className="laptop:col-span-3">
              <FooterLinks />
            </div>
            <div className="laptop:col-span-3">
              <FooterContact />
            </div>
            <div className="laptop:col-span-3">
              <FooterNewsletter />
            </div>
          </div>

          <div className="mt-14">
            <FooterBottom />
          </div>
        </Container>
      </footer>

      <QuickContactBar />
      <BackToTop />
    </>
  );
}
