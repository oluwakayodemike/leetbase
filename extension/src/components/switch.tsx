import * as React from "react";

import { cn } from "../lib/utils";

const Switch = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
  }
>(({ className, checked, onCheckedChange, ...props }, ref) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onCheckedChange?.(!checked)}
    ref={ref}
    className={cn(
      "plasmo-peer plasmo-inline-flex plasmo-h-6 plasmo-w-11 plasmo-shrink-0 plasmo-cursor-pointer plasmo-items-center plasmo-rounded-full plasmo-border-2 plasmo-border-transparent plasmo-transition-colors plasmo-focus-visible:plasmo-outline-none plasmo-focus-visible:plasmo-ring-2 plasmo-focus-visible:plasmo-ring-ring plasmo-focus-visible:plasmo-ring-offset-2 plasmo-focus-visible:plasmo-ring-offset-background plasmo-disabled:plasmo-cursor-not-allowed plasmo-disabled:plasmo-opacity-50",
      checked ? "plasmo-bg-primary" : "plasmo-bg-input",
      className
    )}
    {...props}
  >
    <span
      className={cn(
        "plasmo-pointer-events-none plasmo-block plasmo-h-5 plasmo-w-5 plasmo-rounded-full plasmo-bg-background plasmo-shadow-lg plasmo-ring-0 plasmo-transition-transform",
        checked ? "plasmo-translate-x-5" : "plasmo-translate-x-0"
      )}
    />
  </button>
));

Switch.displayName = "Switch";

export { Switch };
