"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Field } from "@/components/ui/field";
import type { FieldMeta } from "@/types";

type OtpInputProps = FieldMeta & {
  length?: 4 | 5 | 6;
  value?: string;
  onChange?: (value: string) => void;
  autoFocus?: boolean;
};

/**
 * Accessible OTP digit group — arrow keys, paste, backspace supported.
 */
export function OtpInput({
  length = 6,
  value = "",
  onChange,
  autoFocus,
  label,
  helperText,
  errorMessage,
  successMessage,
  state = "default",
  required,
  disabled,
  className,
}: OtpInputProps) {
  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([]);
  const digits = React.useMemo(() => {
    const chars = value.replace(/\D/g, "").slice(0, length).split("");
    return Array.from({ length }, (_, i) => chars[i] ?? "");
  }, [value, length]);

  const emit = (next: string[]) => {
    onChange?.(next.join(""));
  };

  const handleChange = (index: number, char: string) => {
    const digit = char.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = digit;
    emit(next);
    if (digit && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputsRef.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] ?? "");
    emit(next);
    const focusIndex = Math.min(pasted.length, length - 1);
    inputsRef.current[focusIndex]?.focus();
  };

  const id = React.useId();

  return (
    <Field
      id={id}
      label={label}
      helperText={helperText}
      errorMessage={errorMessage}
      successMessage={successMessage}
      state={state}
      required={required}
      disabled={disabled}
      className={className}
    >
      <div
        role="group"
        aria-label={label ?? "One-time password"}
        className="flex gap-2"
        onPaste={handlePaste}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            disabled={disabled}
            autoFocus={autoFocus && index === 0}
            aria-label={`Digit ${index + 1} of ${length}`}
            className={cn(
              "size-12 rounded-2xl border bg-[var(--field-bg)] text-center font-sans text-title text-foreground shadow-soft",
              "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              state === "error" && "border-[var(--field-error)]",
              state === "success" && "border-[var(--field-success)]",
              state === "default" && "border-[var(--field-border)]"
            )}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
          />
        ))}
      </div>
    </Field>
  );
}
