"use client";

import * as React from "react";
import { ReservationModal } from "@/components/booking/ReservationModal";
import type { RoomTypeId } from "@/config/hotel";

type OpenReserveOptions = {
  roomType?: RoomTypeId;
};

type ReservationModalContextValue = {
  open: boolean;
  /** Pre-selected room when opened from Rooms CTA */
  initialRoomType: RoomTypeId | "";
  openReserve: (options?: OpenReserveOptions) => void;
  closeReserve: () => void;
  setOpen: (open: boolean) => void;
};

const ReservationModalContext =
  React.createContext<ReservationModalContextValue | null>(null);

/**
 * Shared modal open state for Navbar, Hero, Rooms, and other CTAs.
 */
export function ReservationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [initialRoomType, setInitialRoomType] = React.useState<
    RoomTypeId | ""
  >("");

  const openReserve = React.useCallback((options?: OpenReserveOptions) => {
    setInitialRoomType(options?.roomType ?? "");
    setOpen(true);
  }, []);

  const value = React.useMemo(
    () => ({
      open,
      initialRoomType,
      setOpen,
      openReserve,
      closeReserve: () => setOpen(false),
    }),
    [open, initialRoomType, openReserve]
  );

  return (
    <ReservationModalContext.Provider value={value}>
      {children}
      <ReservationModal
        open={open}
        onOpenChange={setOpen}
        initialRoomType={initialRoomType}
      />
    </ReservationModalContext.Provider>
  );
}

export function useReservationModal() {
  const ctx = React.useContext(ReservationModalContext);
  if (!ctx) {
    throw new Error(
      "useReservationModal must be used within ReservationProvider"
    );
  }
  return ctx;
}

/** Alias for Hero / Navbar compatibility */
export function useReservation() {
  return useReservationModal();
}
