import * as React from "react";
import { cn } from "@/lib/utils";
import { fieldVariants } from "@/lib/field";
import { Field } from "@/components/ui/field";
import type { ComponentSize, FieldMeta } from "@/types";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  FieldMeta & {
    fieldSize?: ComponentSize;
    withField?: boolean;
  };

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      fieldSize = "md",
      state = "default",
      label,
      helperText,
      errorMessage,
      successMessage,
      required,
      disabled,
      withField = true,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const describedBy = `${inputId}-desc`;
    const hasMessage =
      (state === "error" && errorMessage) ||
      (state === "success" && successMessage) ||
      (state === "default" && helperText);

    const control = (
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        disabled={disabled}
        required={required}
        aria-invalid={state === "error" || undefined}
        aria-describedby={hasMessage ? describedBy : undefined}
        className={cn(
          fieldVariants({ state, fieldSize }),
          "h-auto min-h-[7.5rem] resize-y py-3",
          className
        )}
        {...props}
      />
    );

    if (!withField) return control;

    return (
      <Field
        id={inputId}
        htmlFor={inputId}
        label={label}
        helperText={helperText}
        errorMessage={errorMessage}
        successMessage={successMessage}
        state={state}
        required={required}
        disabled={disabled}
      >
        {control}
      </Field>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
