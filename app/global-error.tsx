"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/**
 * Root layout error boundary — must include html/body.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("[Vijay Vilas global]", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E1116",
          color: "#F8F7F4",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <p
            style={{
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              fontSize: "0.7rem",
              color: "#C9A227",
            }}
          >
            Critical Error
          </p>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 500 }}>
            Vijay Vilas Luxury Hotel
          </h1>
          <p style={{ opacity: 0.7, maxWidth: 360, margin: "1rem auto" }}>
            We could not load the experience. Please refresh the page.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              height: 48,
              padding: "0 1.75rem",
              borderRadius: 16,
              border: "none",
              background: "#C9A227",
              color: "#0E1116",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Refresh Experience
          </button>
        </div>
      </body>
    </html>
  );
}
