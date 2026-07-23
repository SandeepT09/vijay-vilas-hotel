"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  onDark?: boolean;
  onNavigate?: () => void;
  className?: string;
  /** Larger display style for fullscreen mobile menu */
  size?: "desktop" | "mobile";
};

/**
 * Luxury nav link — underline grows from center, gold active/hover.
 */
export function NavLink({
  href,
  children,
  onDark = false,
  onNavigate,
  className,
  size = "desktop",
}: NavLinkProps) {
  const pathname = usePathname();
  const hrefPath = href.split("#")[0] || "/";
  const active =
    hrefPath === "/"
      ? pathname === "/" && !href.includes("#")
      : pathname === hrefPath || pathname.startsWith(`${hrefPath}/`);

  if (size === "mobile") {
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative inline-block overflow-hidden font-display text-[clamp(1.75rem,6vw,2.75rem)] font-medium leading-tight tracking-tight",
          "text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "hover:text-gold focus-visible:text-gold",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-dark",
          active && "text-gold",
          className
        )}
      >
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden
          className={cn(
            "absolute bottom-1 left-1/2 h-px w-full origin-center -translate-x-1/2 bg-gold",
            "scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover:scale-x-100 group-focus-visible:scale-x-100",
            active && "scale-x-100"
          )}
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex items-center px-2.5 py-2 font-sans text-[0.72rem] font-medium tracking-[0.08em]",
        "uppercase transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        onDark
          ? "text-white/75 hover:text-white focus-visible:ring-offset-transparent"
          : "text-text/70 hover:text-dark focus-visible:ring-offset-background",
        active && (onDark ? "text-gold" : "text-gold-accent"),
        className
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-1 left-1/2 h-px w-[calc(100%-1.25rem)] -translate-x-1/2",
          "origin-center scale-x-0 bg-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:scale-x-100 group-focus-visible:scale-x-100",
          active && "scale-x-100"
        )}
      />
    </Link>
  );
}
