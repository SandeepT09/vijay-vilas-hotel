/**
 * Route-level loading UI (Next.js streaming).
 * Primary branded intro is handled by LoadingScreen in Providers.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[50dvh] items-center justify-center pt-[var(--header-height)]"
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="h-px w-24 origin-left animate-pulse bg-gold"
          aria-hidden
        />
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
          Loading
        </span>
      </div>
    </div>
  );
}
