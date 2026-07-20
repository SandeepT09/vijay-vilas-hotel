"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & {
    label?: string;
  }
>(({ className, label, id, ...props }, ref) => {
  const generatedId = React.useId();
  const switchId = id ?? generatedId;

  return (
    <div className="flex items-center gap-3">
      <SwitchPrimitives.Root
        className={cn(
          "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-soft",
          "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-[state=checked]:bg-gold data-[state=unchecked]:bg-muted",
          className
        )}
        id={switchId}
        {...props}
        ref={ref}
      >
        <SwitchPrimitives.Thumb
          className={cn(
            "pointer-events-none block size-5 rounded-full bg-white shadow-soft",
            "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0.5"
          )}
        />
      </SwitchPrimitives.Root>
      {label ? (
        <label
          htmlFor={switchId}
          className="cursor-pointer font-sans text-small text-foreground"
        >
          {label}
        </label>
      ) : null}
    </div>
  );
});
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
