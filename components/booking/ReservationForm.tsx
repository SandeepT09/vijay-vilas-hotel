"use client";

import { OCCASIONS, type OccasionId, type RoomTypeId } from "@/config/hotel";
import { DatePicker } from "@/components/booking/DatePicker";
import { GuestSelector } from "@/components/booking/GuestSelector";
import { RoomSelector } from "@/components/booking/RoomSelector";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LuxurySelect, SelectItem } from "@/components/ui/select";
import type { UseReservationReturn } from "@/hooks/useReservation";
import { cn } from "@/lib/utils";

type ReservationFormProps = {
  booking: UseReservationReturn;
  className?: string;
  onSubmit: () => void;
};

/**
 * Step 1 — collect guest & stay details.
 */
export function ReservationForm({
  booking,
  className,
  onSubmit,
}: ReservationFormProps) {
  const { values, errors, updateField, setFormValues } = booking;

  return (
    <form
      className={cn("space-y-6", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      noValidate
    >
      <div className="grid gap-5 tablet:grid-cols-2">
        <Input
          label="Full name"
          required
          autoComplete="name"
          placeholder="As on your ID"
          value={values.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
          state={errors.fullName ? "error" : "default"}
          errorMessage={errors.fullName}
        />
        <Input
          label="Mobile number"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="10-digit mobile"
          value={values.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          state={errors.phone ? "error" : "default"}
          errorMessage={errors.phone}
        />
      </div>

      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="Optional"
        helperText="We’ll only use this for reservation updates."
        value={values.email}
        onChange={(e) => updateField("email", e.target.value)}
        state={errors.email ? "error" : "default"}
        errorMessage={errors.email}
      />

      <DatePicker
        checkIn={values.checkIn}
        checkOut={values.checkOut}
        checkInError={errors.checkIn}
        checkOutError={errors.checkOut}
        onChange={({ checkIn, checkOut }) =>
          setFormValues({ checkIn, checkOut })
        }
      />

      <GuestSelector
        adults={values.adults}
        childCount={values.children}
        rooms={values.rooms}
        adultsError={errors.adults}
        roomsError={errors.rooms}
        onAdultsChange={(n) => updateField("adults", n)}
        onChildrenChange={(n) => updateField("children", n)}
        onRoomsChange={(n) => updateField("rooms", n)}
      />

      <RoomSelector
        value={values.roomType}
        error={errors.roomType}
        onChange={(id: RoomTypeId) => updateField("roomType", id)}
      />

      <LuxurySelect
        label="Special occasion"
        value={values.occasion}
        onValueChange={(v) => updateField("occasion", v as OccasionId)}
        placeholder="Select occasion"
      >
        {OCCASIONS.map((o) => (
          <SelectItem key={o.id} value={o.id}>
            {o.label}
          </SelectItem>
        ))}
      </LuxurySelect>

      <Textarea
        label="Special requests"
        placeholder="Late check-in, cake, extra pillows…"
        helperText="Optional — we’ll do our best to accommodate."
        value={values.specialRequests}
        onChange={(e) => updateField("specialRequests", e.target.value)}
        rows={3}
      />

      <button type="submit" className="sr-only">
        Continue to review
      </button>
    </form>
  );
}
