import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { fieldVariants } from "@/lib/field";
import { Field } from "@/components/ui/field";
import type { ComponentSize, FieldMeta } from "@/types";

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> &
  FieldMeta & {
    fieldSize?: ComponentSize;
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
    /** When false, renders bare input without Field chrome */
    withField?: boolean;
  };

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      fieldSize = "md",
      state = "default",
      label,
      helperText,
      errorMessage,
      successMessage,
      required,
      disabled,
      icon: IconComponent,
      iconPosition = "left",
      withField = true,
      id,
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
      <div className="relative w-full">
        {IconComponent && iconPosition === "left" ? (
          <IconComponent
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
        ) : null}
        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          required={required}
          aria-invalid={state === "error" || undefined}
          aria-describedby={hasMessage ? describedBy : undefined}
          className={cn(
            fieldVariants({ state, fieldSize }),
            IconComponent && iconPosition === "left" && "pl-11",
            IconComponent && iconPosition === "right" && "pr-11",
            className
          )}
          {...props}
        />
        {IconComponent && iconPosition === "right" ? (
          <IconComponent
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
        ) : null}
      </div>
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
Input.displayName = "Input";

export { Input };
