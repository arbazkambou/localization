"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus, X } from "lucide-react";
import { cn } from "../lib/utils";

function Accordion(
  props: React.ComponentProps<typeof AccordionPrimitive.Root>
) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  variant = "muted",
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item> & {
  variant?: "bordered" | "muted";
}) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "relative overflow-hidden rounded-lg",
        variant === "bordered" &&
          "pl-1 before:absolute before:inset-y-0 before:left-0 before:w-2 before:bg-primary-lightest before:transition-colors data-[state=open]:before:bg-primary-lightest",
        className
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  variant = "muted",
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  variant?: "bordered" | "muted";
}) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex flex-1 items-start justify-between gap-2 rounded-b-lg rounded-t-lg text-left text-sm font-medium transition-all data-[state=open]:rounded-b-none [&[data-state=open]>svg]:rotate-180 cursor-pointer",
          variant === "bordered"
            ? "px-4 sm:px-6 py-5"
            : "bg-muted sm:px-6 py-5 px-4",
          className
        )}
        {...props}
      >
        {children}
        {variant === "bordered" ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-lightest">
            <Plus className="h-4 w-4 text-foreground transition-transform duration-200 group-data-[state=open]:hidden" />
            <X className="hidden h-4 w-4 text-foreground transition-transform duration-200 group-data-[state=open]:flex" />
          </div>
        ) : (
          <>
            <Plus className="h-6 w-6 shrink-0 text-foreground transition-transform duration-200 group-hover:text-primary group-data-[state=open]:hidden group-data-[state=open]:text-primary" />
            <X className="hidden h-6 w-6 shrink-0 text-foreground transition-transform duration-200 group-hover:text-primary group-data-[state=open]:flex group-data-[state=open]:text-primary" />
          </>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="relative overflow-hidden rounded-lg text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("transform bg-muted mx-4 pb-8", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
