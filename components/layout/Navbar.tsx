"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/layout/Logo";
import { TopBar } from "@/components/layout/TopBar";
import { DesktopMenu } from "@/components/layout/DesktopMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ReserveButton } from "@/components/layout/ReserveButton";
import { HamburgerButton } from "@/components/layout/HamburgerButton";
import { useReservation } from "@/components/layout/ReservationContext";
import { useScrollChrome } from "@/hooks/useScrollChrome";
import { cn } from "@/lib/utils";

/**
 * Premium navigation system — floating glass nav, top bar, cinematic mobile menu.
 */
export function Navbar() {
  const { scrolled, visible, y } = useScrollChrome(32);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openReserve } = useReservation();

  /** Light text over dark hero when near the top */
  const onDark = !scrolled && !menuOpen;
  const showTopBar = !menuOpen && (y < 40 || visible);
  const navHidden = !visible && !menuOpen && scrolled;

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [closeMenu]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 top-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          menuOpen ? "z-[60]" : "z-[50]",
          navHidden && "-translate-y-full"
        )}
      >
        <TopBar visible={showTopBar} />

        <motion.header
          className={cn(
            "mx-auto w-full transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled || menuOpen ? "px-3 pt-2 tablet:px-4" : "px-0 pt-0"
          )}
        >
          <div
            className={cn(
              "mx-auto w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              scrolled || menuOpen
                ? "max-w-[var(--container-max)] rounded-2xl border border-gold/25 bg-[var(--glass-bg)] shadow-medium backdrop-blur-xl"
                : "max-w-none border border-transparent bg-transparent shadow-none"
            )}
          >
            <Container>
              <nav
                aria-label="Primary"
                className={cn(
                  "relative flex items-center justify-between gap-3 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  scrolled || menuOpen
                    ? "h-[var(--header-height-scrolled)]"
                    : "h-[var(--header-height)]"
                )}
              >
                <Logo
                  onDark={onDark}
                  compact={scrolled || menuOpen}
                  onNavigate={closeMenu}
                />

                <DesktopMenu onDark={onDark} />

                <div className="relative z-10 flex items-center gap-2.5 tablet:gap-3">
                  <ReserveButton
                    onDark={onDark}
                    size="sm"
                    className="hidden tablet:inline-flex"
                    onClick={() => openReserve()}
                  />

                  <HamburgerButton
                    open={menuOpen}
                    onToggle={() => setMenuOpen((v) => !v)}
                    onDark={onDark}
                    className="laptop:hidden"
                  />
                </div>
              </nav>
            </Container>
          </div>
        </motion.header>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onReserve={() => openReserve()}
      />
    </>
  );
}
