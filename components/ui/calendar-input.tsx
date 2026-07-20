"use client";

import * as React from "react";
import { Calendar } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type CalendarInputProps = Omit<InputProps, "type" | "icon">;

/**
 * Luxury-styled date field (native date input foundation).
 * Swap for a custom calendar popover in a later phase if needed.
 */
export const CalendarInput = React.forwardRef<
  HTMLInputElement,
  CalendarInputProps
>(({ className, ...props }, ref) => (
  <Input
    ref={ref}
    type="date"
    icon={Calendar}
    iconPosition="left"
    className={cn(
      "[&::-webkit-calendar-picker-indicator]:opacity-0",
      className
    )}
    {...props}
  />
));
CalendarInput.displayName = "CalendarInput";
