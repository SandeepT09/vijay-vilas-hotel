"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useReservationModal } from "@/components/layout/ReservationContext";
import {
  CONTACT_COPY,
  INQUIRY_PURPOSES,
  buildInquiryWhatsAppMessage,
  openInquiryWhatsApp,
} from "@/data/contact";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const inquirySchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name."),
    phone: z
      .string()
      .min(10, "Enter a valid phone number.")
      .regex(/^[+\d\s()-]{10,18}$/, "Enter a valid phone number."),
    email: z.string().email("Enter a valid email address."),
    purpose: z.enum([
      "room-reservation",
      "wedding",
      "banquet",
      "corporate-event",
      "restaurant-reservation",
      "general-inquiry",
    ]),
    preferredDate: z.string().optional(),
    guests: z.string().optional(),
    message: z.string().min(10, "Please share a brief message."),
    /** Honeypot — bots fill this; humans never see it */
    companyWebsite: z.string().max(0).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.companyWebsite && data.companyWebsite.length > 0) {
      ctx.addIssue({
        code: "custom",
        message: "Invalid submission.",
        path: ["companyWebsite"],
      });
    }
  });

type InquiryFormValues = z.infer<typeof inquirySchema>;

type InquiryFormProps = {
  className?: string;
};

/**
 * Luxury inquiry form — RHF + Zod; routes to modal or WhatsApp.
 */
export function InquiryForm({ className }: InquiryFormProps) {
  const reduceMotion = useReducedMotion();
  const { openReserve } = useReservationModal();
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      purpose: "room-reservation",
      preferredDate: "",
      guests: "",
      message: "",
      companyWebsite: "",
    },
  });

  const onSubmit = async (values: InquiryFormValues) => {
    // Silent drop if honeypot tripped (schema also blocks)
    if (values.companyWebsite) return;
    await new Promise((r) => setTimeout(r, 600));

    const purposeMeta = INQUIRY_PURPOSES.find((p) => p.id === values.purpose);
    const purposeLabel = purposeMeta?.label ?? values.purpose;

    if (purposeMeta?.channel === "modal") {
      const roomType = purposeMeta.roomType;
      if (roomType === "event-booking" || roomType === "restaurant-reservation") {
        openReserve({ roomType });
      } else {
        openReserve();
      }
      setStatus("success");
      reset();
      return;
    }

    openInquiryWhatsApp(
      buildInquiryWhatsAppMessage({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        purpose: purposeLabel,
        preferredDate: values.preferredDate,
        guests: values.guests,
        message: values.message,
      })
    );
    setStatus("success");
    reset();
  };

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/20 bg-white/75 p-6 shadow-floating backdrop-blur-xl tablet:p-8",
        className
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, ease: luxuryEase }}
    >
      <header className="mb-8">
        <p className="text-caption text-gold-accent">Concierge Inquiry</p>
        <h3 className="mt-2 font-display text-h3 text-dark">
          {CONTACT_COPY.formTitle}
        </h3>
        <p className="mt-2 font-sans text-body text-muted-foreground">
          {CONTACT_COPY.formSubtitle}
        </p>
      </header>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-10 text-center"
            role="status"
          >
            <CheckCircle2 className="size-12 text-gold-accent" aria-hidden />
            <p className="mt-4 font-display text-h4 text-dark">
              {CONTACT_COPY.successTitle}
            </p>
            <p className="mt-2 max-w-sm font-sans text-body text-muted-foreground">
              {CONTACT_COPY.successBody}
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 rounded-2xl border border-gold/30 bg-gold/10 px-5 py-2.5 font-sans text-small font-semibold text-dark transition hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Send Another Inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            className="relative space-y-5"
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Honeypot — visually hidden from users */}
            <div
              className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              aria-hidden
            >
              <label htmlFor="companyWebsite">Company website</label>
              <input
                id="companyWebsite"
                tabIndex={-1}
                autoComplete="off"
                {...register("companyWebsite")}
              />
            </div>

            <FloatingField
              label="Full Name"
              error={errors.fullName?.message}
              required
            >
              <input
                {...register("fullName")}
                autoComplete="name"
                className={fieldClass(!!errors.fullName)}
                aria-invalid={!!errors.fullName}
              />
            </FloatingField>

            <div className="grid gap-5 tablet:grid-cols-2">
              <FloatingField
                label="Phone Number"
                error={errors.phone?.message}
                required
              >
                <input
                  {...register("phone")}
                  type="tel"
                  autoComplete="tel"
                  className={fieldClass(!!errors.phone)}
                  aria-invalid={!!errors.phone}
                />
              </FloatingField>
              <FloatingField
                label="Email"
                error={errors.email?.message}
                required
              >
                <input
                  {...register("email")}
                  type="email"
                  autoComplete="email"
                  className={fieldClass(!!errors.email)}
                  aria-invalid={!!errors.email}
                />
              </FloatingField>
            </div>

            <FloatingField
              label="Purpose"
              error={errors.purpose?.message}
              required
            >
              <select
                {...register("purpose")}
                className={cn(fieldClass(!!errors.purpose), "appearance-none")}
                aria-invalid={!!errors.purpose}
              >
                {INQUIRY_PURPOSES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </FloatingField>

            <div className="grid gap-5 tablet:grid-cols-2">
              <FloatingField label="Preferred Date" error={errors.preferredDate?.message}>
                <input
                  {...register("preferredDate")}
                  type="date"
                  className={fieldClass(!!errors.preferredDate)}
                />
              </FloatingField>
              <FloatingField label="Guests" error={errors.guests?.message}>
                <input
                  {...register("guests")}
                  type="number"
                  min={1}
                  placeholder=" "
                  className={fieldClass(!!errors.guests)}
                />
              </FloatingField>
            </div>

            <FloatingField
              label="Message"
              error={errors.message?.message}
              required
            >
              <textarea
                {...register("message")}
                rows={4}
                className={cn(fieldClass(!!errors.message), "resize-y py-4")}
                aria-invalid={!!errors.message}
              />
            </FloatingField>

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "group relative inline-flex h-12 w-full items-center justify-center overflow-hidden rounded-2xl",
                "bg-gold font-sans text-button font-semibold text-dark shadow-gold",
                "transition-all duration-300 hover:bg-gold-accent hover:text-white",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                "hover-gold-shine disabled:cursor-not-allowed disabled:opacity-70"
              )}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <span className="relative z-10">Submit Inquiry</span>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function fieldClass(hasError: boolean) {
  return cn(
    "peer w-full rounded-2xl border bg-white/90 px-4 pb-2.5 pt-6 font-sans text-body text-foreground shadow-soft outline-none transition",
    "placeholder:text-transparent",
    "focus:border-gold focus:ring-2 focus:ring-gold/30",
    hasError
      ? "border-destructive focus:border-destructive focus:ring-destructive/20"
      : "border-border/70 hover:border-gold/30"
  );
}

function FloatingField({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <div className="relative">
        {children}
        <span
          className={cn(
            "pointer-events-none absolute left-4 top-1.5 text-caption text-muted-foreground"
          )}
        >
          {label}
          {required ? <span className="text-destructive"> *</span> : null}
        </span>
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 font-sans text-small text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
