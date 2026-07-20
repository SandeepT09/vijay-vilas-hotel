"use client";

import { MessageCircle, Navigation, Phone } from "lucide-react";
import { quickContactBar } from "@/data/footer";
import { cn } from "@/lib/utils";

const icons = {
  phone: Phone,
  whatsapp: MessageCircle,
  directions: Navigation,
} as const;

/**
 * Desktop floating quick contact strip — hidden on mobile.
 */
export function QuickContactBar() {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden justify-center pb-5 laptop:flex"
      )}
      aria-label="Quick contact"
    >
      <div
        className={cn(
          "pointer-events-auto flex items-center gap-1 rounded-full border border-gold/25 bg-[#0E1116]/92 p-1.5 shadow-floating backdrop-blur-xl"
        )}
      >
        {quickContactBar.map((item) => {
          const Icon =
            icons[item.id as keyof typeof icons] ?? Phone;
          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 font-sans text-[0.72rem] font-semibold tracking-wide text-white/75",
                "transition-all duration-300 hover:bg-gold hover:text-dark",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              )}
            >
              <Icon className="size-3.5" aria-hidden />
              {item.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
