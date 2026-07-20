"use client";

import { useEffect, useState } from "react";

/**
 * Returns true when viewport width is at or above the given breakpoint (px).
 * SSR-safe: defaults to false until mounted.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);

    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Fine pointer + laptop+ viewport — used for custom cursor gating */
export function useIsDesktop(): boolean {
  return useMediaQuery("(pointer: fine) and (min-width: 1024px)");
}
