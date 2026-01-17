import React from "react"

interface TabOption {
  id: string
  label: string
  icon?: React.ReactNode
}

interface TabsProps {
  tabs: TabOption[]
  activeTab: string
  onChange: (id: string) => void
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="plasmo-border-b plasmo-border-gray-200 plasmo-bg-white">
      <nav className="plasmo-flex" aria-label="Tabs">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                plasmo-group plasmo-relative plasmo-flex plasmo-flex-1 plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-py-3 plasmo-text-xs plasmo-font-medium plasmo-transition-colors
                ${
                  isActive
                    ? "plasmo-text-brand-600"
                    : "plasmo-text-gray-500 plasmo-hover:plasmo-text-gray-700 plasmo-hover:plasmo-bg-gray-50"
                }
              `}>
              {tab.icon && (
                <div
                  className={`plasmo-mb-1 plasmo-h-5 plasmo-w-5 plasmo-transition-colors ${
                    isActive
                      ? "plasmo-text-brand-600"
                      : "plasmo-text-gray-400 plasmo-group-hover:plasmo-text-gray-500"
                  }`}>
                  {tab.icon}
                </div>
              )}
              {tab.label}
              {isActive && (
                <span className="plasmo-absolute plasmo-bottom-0 plasmo-left-0 plasmo-h-0.5 plasmo-w-full plasmo-bg-brand-600" />
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
