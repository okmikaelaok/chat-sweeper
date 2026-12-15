import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type SelectOption = {
  value: string;
  label: string;
  icon: LucideIcon;
  dot?: boolean;
};

type SelectProps = React.ComponentProps<"select"> & {
  options: SelectOption[];
  fieldLabel?: string;
};

// Keep native selection, keyboard navigation and form events in the static UI.
// The customizable picker is styled with the same tokens as our shadcn controls.
export function Select({
  className,
  options,
  fieldLabel,
  ...props
}: SelectProps) {
  return (
    <select className={cn("ui-select font-normal", className)} {...props}>
      {fieldLabel && (
        <button className="select-button">
          <span className="select-label">{fieldLabel}</span>
          <selectedcontent />
        </button>
      )}
      {options.map(({ value, label, icon: Icon, dot }) => (
        <option key={value} value={value}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
          {dot && (
            <>
              <span className="option-dot" aria-hidden="true" />
              <span className="sr-only">(new)</span>
            </>
          )}
        </option>
      ))}
    </select>
  );
}
