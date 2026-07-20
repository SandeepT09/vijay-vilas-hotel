"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FOOTER_NEWSLETTER } from "@/data/footer";
import { luxuryEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FooterNewsletterProps = {
  className?: string;
};

/**
 * Newsletter signup — future API ready.
 */
export function FooterNewsletter({ className }: FooterNewsletterProps) {
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError("Enter a valid email address.");
      setStatus("error");
      return;
    }
    setError("");
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 700));
    setStatus("success");
    setEmail("");
  };

  return (
    <motion.div
      className={cn(className)}
      data-newsletter-api-ready="true"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.6, delay: 0.1, ease: luxuryEase }}
    >
      <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
        Newsletter
      </p>
      <h3 className="mt-4 font-display text-h4 text-white">
        {FOOTER_NEWSLETTER.heading}
      </h3>
      <p className="mt-2 font-sans text-small leading-relaxed text-white/55">
        {FOOTER_NEWSLETTER.description}
      </p>

      {status === "success" ? (
        <p
          role="status"
          className="mt-5 flex items-center gap-2 font-sans text-small text-gold"
        >
          <CheckCircle2 className="size-4" aria-hidden />
          You are on the list. Welcome.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 space-y-3" noValidate>
          <label className="sr-only" htmlFor="footer-newsletter-email">
            Email address
          </label>
          <input
            id="footer-newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder={FOOTER_NEWSLETTER.placeholder}
            autoComplete="email"
            aria-invalid={status === "error"}
            className={cn(
              "h-12 w-full rounded-2xl border bg-white/5 px-4 font-sans text-small text-white outline-none transition",
              "placeholder:text-white/35",
              "focus:border-gold focus:ring-2 focus:ring-gold/30",
              status === "error"
                ? "border-destructive"
                : "border-white/15 hover:border-gold/30"
            )}
          />
          {error ? (
            <p role="alert" className="font-sans text-small text-destructive">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={status === "loading"}
            className={cn(
              "inline-flex h-11 w-full items-center justify-center rounded-2xl bg-gold font-sans text-small font-semibold text-dark shadow-gold",
              "transition-all duration-300 hover:bg-gold-accent hover:text-white hover-gold-shine",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-70"
            )}
          >
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
                Subscribing…
              </>
            ) : (
              FOOTER_NEWSLETTER.buttonLabel
            )}
          </button>
        </form>
      )}

      <p className="mt-4 font-sans text-[0.7rem] leading-relaxed text-white/35">
        {FOOTER_NEWSLETTER.privacyNote}
      </p>
    </motion.div>
  );
}
