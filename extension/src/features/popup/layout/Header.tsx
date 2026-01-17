import React from "react"

export const Header: React.FC = () => {
  return (
    <header className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-px-4 plasmo-py-3 plasmo-bg-white plasmo-border-b plasmo-border-gray-200 plasmo-sticky plasmo-top-0 plasmo-z-50">
      <div className="plasmo-flex plasmo-items-center plasmo-space-x-2">
        <div className="plasmo-h-7 plasmo-w-7 plasmo-bg-brand-600 plasmo-rounded-md plasmo-flex plasmo-items-center plasmo-justify-center plasmo-text-white plasmo-font-bold plasmo-shadow-sm">
          <svg
            className="plasmo-w-4 plasmo-h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
        <h1 className="plasmo-text-base plasmo-font-bold plasmo-text-gray-900 plasmo-tracking-tight">
          LeetBase
        </h1>
      </div>
      <div className="plasmo-flex plasmo-items-center plasmo-space-x-2">
        <span className="plasmo-inline-flex plasmo-items-center plasmo-rounded-full plasmo-bg-green-50 plasmo-px-2 plasmo-py-1 plasmo-text-xs plasmo-font-medium plasmo-text-green-700 plasmo-ring-1 plasmo-ring-inset plasmo-ring-green-600/20">
          Connected
        </span>
      </div>
    </header>
  )
}
