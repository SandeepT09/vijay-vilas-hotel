"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SearchInputProps = Omit<InputProps, "icon" | "iconPosition" | "type"> & {
  onClear?: () => void;
  clearable?: boolean;
};

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      className,
      clearable = true,
      onClear,
      value,
      onChange,
      withField = true,
      ...props
    },
    ref
  ) => {
    const showClear =
      clearable && typeof value === "string" && value.length > 0;

    return (
      <div className="relative w-full">
        <Input
          ref={ref}
          type="search"
          icon={Search}
          iconPosition="left"
          withField={withField}
          value={value}
          onChange={onChange}
          className={cn(showClear && "pr-11", className)}
          {...props}
        />
        {showClear ? (
          <button
            type="button"
            aria-label="Clear search"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ top: withField && props.label ? "calc(50% + 0.75rem)" : "50%" }}
            onClick={() => {
              onClear?.();
            }}
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>
    );
  }
);
SearchInput.displayName = "SearchInput";
