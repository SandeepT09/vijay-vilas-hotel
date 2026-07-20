import type { OccasionId, RoomTypeId } from "@/config/hotel";

export type ReservationStep = "form" | "review" | "confirmation";

export type ReservationFormValues = {
  fullName: string;
  phone: string;
  email: string;
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
  rooms: number;
  roomType: RoomTypeId | "";
  occasion: OccasionId;
  specialRequests: string;
};

export type ReservationErrors = Partial<
  Record<keyof ReservationFormValues, string>
>;

export const INITIAL_RESERVATION_VALUES: ReservationFormValues = {
  fullName: "",
  phone: "",
  email: "",
  checkIn: null,
  checkOut: null,
  adults: 2,
  children: 0,
  rooms: 1,
  roomType: "",
  occasion: "none",
  specialRequests: "",
};
