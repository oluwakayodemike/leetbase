import * as React from "react"

import { cn } from "../lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default:
        "plasmo-bg-primary plasmo-text-primary-foreground plasmo-hover:plasmo-bg-primary/90",
      destructive:
        "plasmo-bg-destructive plasmo-text-destructive-foreground plasmo-hover:plasmo-bg-destructive/90",
      outline:
        "plasmo-border plasmo-border-input plasmo-bg-background plasmo-hover:plasmo-bg-accent plasmo-hover:plasmo-text-accent-foreground",
      secondary:
        "plasmo-bg-secondary plasmo-text-secondary-foreground plasmo-hover:plasmo-bg-secondary/80",
      ghost:
        "plasmo-hover:plasmo-bg-accent plasmo-hover:plasmo-text-accent-foreground",
      link: "plasmo-text-primary plasmo-underline-offset-4 plasmo-hover:plasmo-underline"
    }

    const sizes = {
      default: "plasmo-h-10 plasmo-px-4 plasmo-py-2",
      sm: "plasmo-h-9 plasmo-rounded-md plasmo-px-3",
      lg: "plasmo-h-11 plasmo-rounded-md plasmo-px-8",
      icon: "plasmo-h-10 plasmo-w-10"
    }

    return (
      <button
        className={cn(
          "plasmo-inline-flex plasmo-items-center plasmo-justify-center plasmo-whitespace-nowrap plasmo-rounded-md plasmo-text-sm plasmo-font-medium plasmo-ring-offset-background plasmo-transition-colors plasmo-focus-visible:plasmo-outline-none plasmo-focus-visible:plasmo-ring-2 plasmo-focus-visible:plasmo-ring-ring plasmo-focus-visible:plasmo-ring-offset-2 plasmo-disabled:plasmo-pointer-events-none plasmo-disabled:plasmo-opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
