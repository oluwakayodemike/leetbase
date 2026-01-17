import React from "react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = "",
  ...props
}) => {
  return (
    <div className="plasmo-w-full">
      {label && (
        <label className="plasmo-block plasmo-text-xs plasmo-font-semibold plasmo-text-gray-700 plasmo-mb-1.5">
          {label}
        </label>
      )}
      <div className="plasmo-relative">
        <input
          className={`plasmo-block plasmo-w-full plasmo-rounded-lg plasmo-border-gray-300 plasmo-bg-gray-50 plasmo-text-sm plasmo-text-gray-900 plasmo-transition-colors plasmo-focus:plasmo-border-brand-500 plasmo-focus:plasmo-bg-white plasmo-focus:plasmo-ring-brand-500 ${
            icon ? "plasmo-pl-10" : ""
          } ${error ? "plasmo-border-red-500 plasmo-focus:plasmo-border-red-500 plasmo-focus:plasmo-ring-red-500" : ""} ${className}`}
          {...props}
        />
        {icon && (
          <div className="plasmo-pointer-events-none plasmo-absolute plasmo-inset-y-0 plasmo-left-0 plasmo-flex plasmo-items-center plasmo-pl-3">
            <span className="plasmo-text-gray-500 plasmo-h-5 plasmo-w-5  plasmo-flex plasmo-items-center plasmo-justify-center">
              {icon}
            </span>
          </div>
        )}
      </div>
      {error && (
        <p className="plasmo-mt-1.5 plasmo-text-xs plasmo-text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}
