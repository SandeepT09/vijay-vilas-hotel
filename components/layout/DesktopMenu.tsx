"use client";

import { NAV_LINKS } from "@/lib/constants";
import { NavLink } from "@/components/layout/NavLink";
import { cn } from "@/lib/utils";

type DesktopMenuProps = {
  onDark?: boolean;
  className?: string;
};

/**
 * Center desktop navigation — laptop+ only.
 */
export function DesktopMenu({ onDark = false, className }: DesktopMenuProps) {
  return (
    <ul
      className={cn(
        "absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 laptop:flex",
        className
      )}
      role="list"
    >
      {NAV_LINKS.map((link) => (
        <li key={link.href}>
          <NavLink href={link.href} onDark={onDark}>
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
