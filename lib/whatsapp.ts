import { HOTEL_CONFIG } from "@/config/hotel";
import { buildReservationSummary } from "@/lib/booking";
import { normalizePhone } from "@/lib/utils";
import type { ReservationFormValues } from "@/types/reservation";

/**
 * Builds a polished WhatsApp message from reservation details.
 * Never shown in the UI until the final continue action.
 */
export function generateWhatsAppMessage(values: ReservationFormValues): string {
  const s = buildReservationSummary(values);
  const phone = normalizePhone(s.phone);
  const local =
    phone.length > 10 && phone.startsWith("91") ? phone.slice(-10) : phone;

  const lines = [
    `Hello ${HOTEL_CONFIG.name},`,
    ``,
    `I would like to reserve a room.`,
    ``,
    `Guest Name:`,
    s.guestName,
    ``,
    `Phone:`,
    local,
  ];

  if (s.email) {
    lines.push(``, `Email:`, s.email);
  }

  lines.push(
    ``,
    `Room:`,
    s.room,
    ``,
    `Adults:`,
    String(s.adults),
    ``,
    `Children:`,
    String(s.children),
    ``,
    `Rooms:`,
    String(s.rooms),
    ``,
    `Check-in:`,
    s.checkIn,
    ``,
    `Check-out:`,
    s.checkOut,
    ``,
    `Nights:`,
    String(s.nights)
  );

  if (s.occasion && s.occasion !== "None") {
    lines.push(``, `Occasion:`, s.occasion);
  }

  if (s.specialRequests) {
    lines.push(``, `Special Request:`, s.specialRequests);
  }

  lines.push(``, `Please confirm availability.`, ``, `Thank you.`);

  return lines.join("\n");
}

/**
 * Opens WhatsApp (mobile app or web) with a prefilled message.
 * Abstracted so a future booking API can replace this call site.
 */
export function openWhatsAppReservation(
  values: ReservationFormValues,
  phoneNumber: string = HOTEL_CONFIG.whatsappNumber
): void {
  const message = generateWhatsAppMessage(values);
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

/**
 * Future-ready booking submit adapter.
 * Today: WhatsApp. Tomorrow: POST /api/reservations.
 */
export async function submitReservation(
  values: ReservationFormValues
): Promise<{ channel: "whatsapp" }> {
  openWhatsAppReservation(values);
  return { channel: "whatsapp" };
}
