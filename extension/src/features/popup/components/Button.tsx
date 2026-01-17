import React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost"
  fullWidth?: boolean
  isLoading?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = false,
  isLoading = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "plasmo-inline-flex plasmo-items-center plasmo-justify-center plasmo-rounded-md plasmo-px-4 plasmo-py-2 plasmo-text-sm plasmo-font-medium plasmo-transition-all plasmo-duration-200 plasmo-focus:plasmo-outline-none plasmo-focus:plasmo-ring-2 plasmo-focus:plasmo-ring-brand-500 plasmo-focus:plasmo-ring-offset-2 disabled:plasmo-opacity-50 disabled:plasmo-cursor-not-allowed"

  const variants = {
    primary:
      "plasmo-bg-brand-600 plasmo-text-white plasmo-hover:plasmo-bg-brand-700 plasmo-shadow-sm plasmo-hover:plasmo-shadow",
    secondary:
      "plasmo-bg-brand-50 plasmo-text-brand-700 plasmo-hover:plasmo-bg-brand-100",
    outline:
      "plasmo-border plasmo-border-gray-300 plasmo-bg-white plasmo-text-gray-700 plasmo-hover:plasmo-bg-gray-50",
    ghost:
      "plasmo-text-gray-600 plasmo-hover:plasmo-bg-gray-100 plasmo-hover:plasmo-text-gray-900"
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${
        fullWidth ? "plasmo-w-full" : ""
      } ${className}`}
      disabled={disabled || isLoading}
      {...props}>
      {isLoading ? (
        <svg
          className="plasmo-mr-2 plasmo-h-4 plasmo-w-4 plasmo-animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24">
          <circle
            className="plasmo-opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"></circle>
          <path
            className="plasmo-opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      {children}
    </button>
  )
}
