"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { ReservationProvider } from "@/components/layout/ReservationContext";
import { SmoothScroll } from "./SmoothScroll";
import { LoadingScreen } from "./LoadingScreen";
import { CustomCursor } from "./CustomCursor";
import { ScrollProgress } from "./ScrollProgress";

/**
 * Client-side providers: React Query, Lenis, chrome overlays, DS toast/tooltip.
 * Keep RootLayout as a Server Component — all client concerns live here.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider delayDuration={200} skipDelayDuration={100}>
        <ReservationProvider>
          <SmoothScroll>
            <LoadingScreen />
            <CustomCursor />
            <ScrollProgress />
            {children}
            <Toaster />
          </SmoothScroll>
        </ReservationProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
