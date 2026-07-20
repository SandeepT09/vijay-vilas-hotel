"use client";

import { useEffect, useState } from "react";

/**
 * True after the initial loading screen has completed.
 * Persists for the session so revisits within SPA navigation skip the intro.
 */
export function useLoadingComplete(): boolean {
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const alreadyDone = sessionStorage.getItem("vv-loading-complete");
    if (alreadyDone === "true") {
      setComplete(true);
      return;
    }

    const handler = () => setComplete(true);
    window.addEventListener("vv:loading-complete", handler);
    return () => window.removeEventListener("vv:loading-complete", handler);
  }, []);

  return complete;
}
