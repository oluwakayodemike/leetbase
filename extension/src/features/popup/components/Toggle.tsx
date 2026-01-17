import React from "react"

interface ToggleProps {
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export const Toggle: React.FC<ToggleProps> = ({
  label,
  description,
  checked,
  onChange
}) => {
  return (
    <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-py-3">
      <div className="plasmo-flex plasmo-flex-col">
        <span className="plasmo-text-sm plasmo-font-medium plasmo-text-gray-900">
          {label}
        </span>
        {description && (
          <span className="plasmo-text-xs plasmo-text-gray-500">
            {description}
          </span>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`plasmo-relative plasmo-inline-flex plasmo-h-6 plasmo-w-11 plasmo-flex-shrink-0 plasmo-cursor-pointer plasmo-rounded-full plasmo-border-2 plasmo-border-transparent plasmo-transition-colors plasmo-duration-200 plasmo-ease-in-out plasmo-focus:plasmo-outline-none plasmo-focus:plasmo-ring-2 plasmo-focus:plasmo-ring-brand-500 plasmo-focus:plasmo-ring-offset-2 ${
          checked ? "plasmo-bg-brand-600" : "plasmo-bg-gray-200"
        }`}>
        <span
          className={`plasmo-pointer-events-none plasmo-inline-block plasmo-h-5 plasmo-w-5 plasmo-transform plasmo-rounded-full plasmo-bg-white plasmo-shadow plasmo-ring-0 plasmo-transition plasmo-duration-200 plasmo-ease-in-out ${
            checked ? "plasmo-translate-x-5" : "plasmo-translate-x-0"
          }`}
        />
      </button>
    </div>
  )
}
