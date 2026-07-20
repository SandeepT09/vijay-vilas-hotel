import * as React from "react";
import { cn } from "@/lib/utils";
import {
  errorClassName,
  helperClassName,
  successClassName,
} from "@/lib/field";
import { Label } from "@/components/ui/label";
import type { FieldMeta } from "@/types";

type FieldProps = FieldMeta & {
  children: React.ReactNode;
  htmlFor?: string;
};

/**
 * Composes label + control + helper / error / success messaging.
 */
export function Field({
  children,
  label,
  helperText,
  errorMessage,
  successMessage,
  state = "default",
  required,
  disabled,
  className,
  id,
  htmlFor,
}: FieldProps) {
  const describedById = id ? `${id}-desc` : undefined;
  const message =
    state === "error"
      ? errorMessage
      : state === "success"
        ? successMessage
        : helperText;

  return (
    <div
      className={cn("w-full", disabled && "opacity-60", className)}
      data-state={state}
    >
      {label ? (
        <Label htmlFor={htmlFor ?? id} required={required}>
          {label}
        </Label>
      ) : null}
      {children}
      {message ? (
        <p
          id={describedById}
          role={state === "error" ? "alert" : undefined}
          className={cn(
            state === "error" && errorClassName,
            state === "success" && successClassName,
            state === "default" && helperClassName
          )}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
