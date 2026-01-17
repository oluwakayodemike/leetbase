import React from "react"

export const Card: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className = "" }) => {
  return (
    <div
      className={`plasmo-bg-white plasmo-rounded-xl plasmo-border plasmo-border-gray-200 plasmo-shadow-sm plasmo-overflow-hidden ${className}`}>
      {children}
    </div>
  )
}
