"use client";

import { useEffect } from "react";
import { LuxuryButton } from "@/components/common/LuxuryButton";
import { OutlineButton } from "@/components/common/OutlineButton";
import { Container } from "@/components/common/Container";
import { SITE_NAME } from "@/lib/constants";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/**
 * Route-level error UI — calm luxury recovery.
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("[Vijay Vilas]", error);
  }, [error]);

  return (
    <section
      aria-labelledby="error-title"
      className="relative flex min-h-[70dvh] items-center bg-background pt-[var(--header-height)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(199,169,107,0.12),transparent_55%)]"
      />
      <Container className="relative py-20 text-center">
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-gold-accent">
          Something went wrong
        </p>
        <h1
          id="error-title"
          className="mt-4 font-display text-4xl font-medium tracking-tight text-dark tablet:text-5xl"
        >
          A momentary interruption
        </h1>
        <p className="mx-auto mt-5 max-w-md font-sans text-base text-muted-foreground">
          {SITE_NAME} encountered an unexpected issue. Please try again—our
          hospitality continues uninterrupted.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <LuxuryButton size="lg" onClick={reset}>
            Try Again
          </LuxuryButton>
          <OutlineButton size="lg" href="/">
            Return Home
          </OutlineButton>
        </div>
        {error.digest ? (
          <p className="mt-8 font-sans text-[0.7rem] text-muted-foreground/60">
            Reference: {error.digest}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
