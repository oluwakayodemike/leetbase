import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "~lib/utils";

const badgeVariants = cva(
  "plasmo-inline-flex plasmo-items-center plasmo-rounded-full plasmo-border plasmo-px-3 plasmo-py-1 plasmo-text-xs plasmo-font-medium plasmo-transition-colors focus:plasmo-outline-none focus:plasmo-ring-2 focus:plasmo-ring-ring focus:plasmo-ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "plasmo-border-transparent plasmo-bg-orange-500 plasmo-text-white hover:plasmo-bg-orange-600",
        secondary:
          "plasmo-border-gray-300 plasmo-bg-transparent plasmo-text-gray-600 hover:plasmo-bg-gray-100 dark:plasmo-border-gray-600 dark:plasmo-text-gray-300 dark:hover:plasmo-bg-gray-800",
        destructive:
          "plasmo-border-transparent plasmo-bg-destructive plasmo-text-destructive-foreground hover:plasmo-bg-destructive/80",
        outline: "plasmo-text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
