import { Container } from "@/components/common/Container";
import { LuxuryButton } from "@/components/common/LuxuryButton";
import { OutlineButton } from "@/components/common/OutlineButton";
import { SITE_NAME } from "@/lib/constants";

/**
 * Custom 404 — calm, editorial, on-brand.
 */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative flex min-h-[80dvh] items-center bg-background pt-[var(--header-height)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(199,169,107,0.12),transparent_55%)]"
      />

      <Container className="relative py-20 text-center">
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-gold-accent">
          Error 404
        </p>
        <h1
          id="not-found-title"
          className="mt-4 font-display text-4xl font-medium tracking-tight text-dark tablet:text-5xl laptop:text-6xl"
        >
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md font-sans text-base text-muted-foreground">
          The page you are looking for has moved or no longer exists at{" "}
          {SITE_NAME}.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <LuxuryButton size="lg" href="/">
            Return Home
          </LuxuryButton>
          <OutlineButton size="lg" href="/#contact">
            Contact Concierge
          </OutlineButton>
        </div>
      </Container>
    </section>
  );
}
