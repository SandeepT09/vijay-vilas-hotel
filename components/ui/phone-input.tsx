"use client";

import * as React from "react";
import { Input, type InputProps } from "@/components/ui/input";
import { formatPhone, normalizePhone } from "@/lib/utils";
import { cn } from "@/lib/utils";

type PhoneInputProps = Omit<InputProps, "type" | "icon"> & {
  /** Format display on blur */
  formatOnBlur?: boolean;
};

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      className,
      formatOnBlur = true,
      onBlur,
      withField = true,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn("relative", withField && "w-full")}>
        <div
          className={cn(
            "pointer-events-none absolute left-4 z-10 font-sans text-small font-medium text-muted-foreground",
            withField && props.label ? "top-[2.65rem]" : "top-1/2 -translate-y-1/2"
          )}
          aria-hidden
        >
          +91
        </div>
        <Input
          ref={ref}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          withField={withField}
          className={cn("pl-14", className)}
          onBlur={(e) => {
            if (formatOnBlur && e.target.value) {
              const normalized = normalizePhone(e.target.value);
              const local =
                normalized.length > 10 ? normalized.slice(-10) : normalized;
              e.target.value = formatPhone(local, { withCountryCode: false });
            }
            onBlur?.(e);
          }}
          {...props}
        />
      </div>
    );
  }
);
PhoneInput.displayName = "PhoneInput";
