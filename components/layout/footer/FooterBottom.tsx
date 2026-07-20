"use client";

import Link from "next/link";
import { FOOTER_BRAND, FOOTER_COPYRIGHT, certifications, legalLinks, paymentMethods } from "@/data/footer";
import { cn } from "@/lib/utils";

type FooterBottomProps = {
  className?: string;
};

/**
 * Legal, payments, certifications, copyright.
 */
export function FooterBottom({ className }: FooterBottomProps) {
  const year = new Date().getFullYear();

  return (
    <div className={cn("border-t border-white/10 pt-8", className)}>
      <div className="flex flex-col gap-8 laptop:flex-row laptop:justify-between">
        <nav aria-label="Legal">
          <ul className="flex flex-wrap gap-x-5 gap-y-2" role="list">
            {legalLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className="font-sans text-[0.72rem] text-white/40 transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/30">
              Payments
            </p>
            <ul className="mt-2 flex flex-wrap gap-2" role="list">
              {paymentMethods.map((method) => (
                <li
                  key={method.id}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-sans text-[0.65rem] tracking-wide text-white/50"
                >
                  {method.label}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/30">
              Recognition
            </p>
            <ul className="mt-2 flex flex-wrap gap-2" role="list">
              {certifications.map((item) => (
                <li
                  key={item.id}
                  className="rounded-full border border-gold/20 bg-gold/5 px-2.5 py-1 font-sans text-[0.65rem] tracking-wide text-gold/80"
                >
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 tablet:flex-row tablet:items-center tablet:justify-between">
        <p className="font-sans text-small text-white/45">
          © {year} {FOOTER_BRAND.name}.
        </p>
        <p className="font-sans text-[0.72rem] text-white/30">
          {FOOTER_COPYRIGHT.tagline}
        </p>
      </div>
    </div>
  );
}
