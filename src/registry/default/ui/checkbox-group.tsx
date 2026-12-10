"use client";

import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import type React from "react";
import { cn } from "@/registry/default/lib/utils";

export type CheckboxGroupProps = CheckboxGroupPrimitive.Props;

export function CheckboxGroup({
  className,
  ...props
}: CheckboxGroupPrimitive.Props): React.ReactElement {
  return (
    <CheckboxGroupPrimitive
      className={cn(
        "relative flex flex-col items-start gap-2.5",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])]:font-medium",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*]:relative [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*]:ms-6",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:pointer-events-none [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:absolute [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:-start-3.75 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:-top-2.5 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:bottom-0 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:w-px [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:after:bg-border",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])+*:not(:last-child)]:after:-top-2",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:pointer-events-none [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:absolute [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:-start-3.5 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:top-[calc(50%-1px)] [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:h-px [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:w-2.5 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:not(:last-child)]:before:bg-border",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:pointer-events-none [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:absolute [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:-start-3.75 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:-top-2.5 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:h-[calc(50%+0.625rem)] [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:w-2.75 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:rounded-bl-sm [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:border-border [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:border-s [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])~*:last-child]:before:border-b",
        "[&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])+*:last-child]:before:-top-2 [&>:is(label,[data-slot=label],[data-slot=field-label]):has([data-parent])+*:last-child]:before:h-[calc(50%+0.5rem)]",
        className,
      )}
      data-slot="checkbox-group"
      {...props}
    />
  );
}

export { CheckboxGroupPrimitive };
