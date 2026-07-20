"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RoomTypeId } from "@/config/hotel";
import { isBookingValid, validateBooking } from "@/lib/booking";
import { submitReservation } from "@/lib/whatsapp";
import {
  INITIAL_RESERVATION_VALUES,
  type ReservationErrors,
  type ReservationFormValues,
  type ReservationStep,
} from "@/types/reservation";

type UseReservationOptions = {
  onComplete?: () => void;
  /** Prefill room when modal opens from a room CTA */
  initialRoomType?: RoomTypeId | "";
  open?: boolean;
};

/**
 * Reservation flow state machine — form → review → confirmation → WhatsApp.
 */
export function useReservation(options?: UseReservationOptions) {
  const onCompleteRef = useRef(options?.onComplete);
  onCompleteRef.current = options?.onComplete;

  const [step, setStep] = useState<ReservationStep>("form");
  const [values, setValues] = useState<ReservationFormValues>(
    INITIAL_RESERVATION_VALUES
  );
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState(false);

  const reset = useCallback((roomType: RoomTypeId | "" = "") => {
    setStep("form");
    setValues({ ...INITIAL_RESERVATION_VALUES, roomType });
    setErrors({});
    setIsSubmitting(false);
    setTouched(false);
  }, []);

  // When modal opens, seed room selection
  useEffect(() => {
    if (options?.open) {
      reset(options.initialRoomType ?? "");
    }
  }, [options?.open, options?.initialRoomType, reset]);

  const updateField = useCallback(
    <K extends keyof ReservationFormValues>(
      key: K,
      value: ReservationFormValues[K]
    ) => {
      setValues((prev) => {
        const next = { ...prev, [key]: value };
        if (touched) setErrors(validateBooking(next));
        return next;
      });
    },
    [touched]
  );

  const setFormValues = useCallback(
    (patch: Partial<ReservationFormValues>) => {
      setValues((prev) => {
        const next = { ...prev, ...patch };
        if (touched) setErrors(validateBooking(next));
        return next;
      });
    },
    [touched]
  );

  const goToReview = useCallback(() => {
    setTouched(true);
    const nextErrors = validateBooking(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStep("review");
      return true;
    }
    return false;
  }, [values]);

  const goToForm = useCallback(() => setStep("form"), []);

  const goToConfirmation = useCallback(() => {
    if (!isBookingValid(values)) {
      setTouched(true);
      setErrors(validateBooking(values));
      setStep("form");
      return;
    }
    setStep("confirmation");
  }, [values]);

  const continueToWhatsApp = useCallback(async () => {
    if (!isBookingValid(values)) return;
    setIsSubmitting(true);
    try {
      await submitReservation(values);
      onCompleteRef.current?.();
    } finally {
      setIsSubmitting(false);
    }
  }, [values]);

  const nights = useMemo(() => {
    if (!values.checkIn || !values.checkOut) return 0;
    const ms = values.checkOut.getTime() - values.checkIn.getTime();
    return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
  }, [values.checkIn, values.checkOut]);

  return {
    step,
    setStep,
    values,
    errors,
    isSubmitting,
    nights,
    updateField,
    setFormValues,
    goToReview,
    goToForm,
    goToConfirmation,
    continueToWhatsApp,
    reset,
  };
}

export type UseReservationReturn = ReturnType<typeof useReservation>;
