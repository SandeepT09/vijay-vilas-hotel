"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { Room } from "@/lib/rooms";
import { cn } from "@/lib/utils";

type RoomAccordionProps = {
  room: Room;
  className?: string;
};

/**
 * Expandable full details — occupancy, amenities list, etc.
 */
export function RoomAccordion({ room, className }: RoomAccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("w-full", className)}
    >
      <AccordionPrimitive.Item value="details" className="border-b border-border">
        <AccordionPrimitive.Header>
          <AccordionPrimitive.Trigger
            className={cn(
              "group flex w-full items-center justify-between py-3 font-sans text-small font-semibold tracking-wide text-gold-accent",
              "transition-colors hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              "[&[data-state=open]>svg]:rotate-180"
            )}
          >
            View Full Details
            <ChevronDown
              className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              aria-hidden
            />
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
          <dl className="grid gap-3 pb-5 pt-1 tablet:grid-cols-2">
            {room.details.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-3 rounded-xl bg-muted/40 px-3 py-2"
              >
                <dt className="text-caption normal-case tracking-normal text-muted-foreground">
                  {row.label}
                </dt>
                <dd className="text-right font-sans text-small font-medium text-foreground">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    </AccordionPrimitive.Root>
  );
}
