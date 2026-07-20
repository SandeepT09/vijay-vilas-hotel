import { differenceInCalendarDays, format, isAfter, isBefore, startOfDay } from "date-fns";
import { getOccasionLabel, getRoomById, type RoomTypeId } from "@/config/hotel";
import { normalizePhone } from "@/lib/utils";
import type {
  ReservationErrors,
  ReservationFormValues,
} from "@/types/reservation";

/**
 * Number of nights between check-in and check-out.
 */
export function calculateNights(
  checkIn: Date | null,
  checkOut: Date | null
): number {
  if (!checkIn || !checkOut) return 0;
  const nights = differenceInCalendarDays(checkOut, checkIn);
  return nights > 0 ? nights : 0;
}

/**
 * Display date for reservation UI and WhatsApp copy.
 */
export function formatBookingDate(
  value: Date | null,
  pattern = "d MMMM yyyy"
): string {
  if (!value) return "—";
  return format(value, pattern);
}

/**
 * Validates the reservation form. Returns field errors map.
 */
export function validateBooking(
  values: ReservationFormValues
): ReservationErrors {
  const errors: ReservationErrors = {};
  const today = startOfDay(new Date());

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const digits = normalizePhone(values.phone);
  const local =
    digits.length > 10 && digits.startsWith("91")
      ? digits.slice(-10)
      : digits;

  if (!local || local.length !== 10) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  } else if (!/^[6-9]\d{9}$/.test(local)) {
    errors.phone = "Enter a valid Indian mobile number.";
  }

  if (values.email.trim()) {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
    if (!emailOk) errors.email = "Enter a valid email address.";
  }

  if (!values.checkIn) {
    errors.checkIn = "Select a check-in date.";
  } else if (isBefore(startOfDay(values.checkIn), today)) {
    errors.checkIn = "Check-in cannot be in the past.";
  }

  if (!values.checkOut) {
    errors.checkOut = "Select a check-out date.";
  } else if (
    values.checkIn &&
    !isAfter(startOfDay(values.checkOut), startOfDay(values.checkIn))
  ) {
    errors.checkOut = "Check-out must be after check-in.";
  }

  if (values.adults < 1) {
    errors.adults = "At least one adult is required.";
  }

  if (values.children < 0) {
    errors.children = "Children cannot be negative.";
  }

  if (values.rooms < 1) {
    errors.rooms = "At least one room is required.";
  }

  if (!values.roomType) {
    errors.roomType = "Please select a room type.";
  }

  return errors;
}

export function isBookingValid(values: ReservationFormValues): boolean {
  return Object.keys(validateBooking(values)).length === 0;
}

export function getRoomDisplayName(roomType: RoomTypeId | ""): string {
  if (!roomType) return "—";
  return getRoomById(roomType)?.name ?? roomType;
}

export function buildReservationSummary(values: ReservationFormValues) {
  return {
    guestName: values.fullName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    room: getRoomDisplayName(values.roomType),
    roomType: values.roomType,
    adults: values.adults,
    children: values.children,
    rooms: values.rooms,
    checkIn: formatBookingDate(values.checkIn),
    checkOut: formatBookingDate(values.checkOut),
    nights: calculateNights(values.checkIn, values.checkOut),
    occasion: getOccasionLabel(values.occasion),
    specialRequests: values.specialRequests.trim(),
  };
}
