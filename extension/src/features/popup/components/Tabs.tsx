import React from "react"

import { cn } from "../lib/utils"

interface Tab {
  id: string
  label: string
  icon: React.ReactNode
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
}

export const Tabs = ({ tabs, activeTab, onChange, className }: TabsProps) => {
  return (
    <div
      className={cn(
        "plasmo-flex plasmo-bg-background plasmo-border-t plasmo-border-border plasmo-h-16 plasmo-shrink-0",
        className
      )}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "plasmo-flex-1 plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-gap-1 plasmo-text-xs plasmo-font-medium plasmo-transition-colors hover:plasmo-bg-muted/50",
              isActive
                ? "plasmo-text-primary"
                : "plasmo-text-muted-foreground hover:plasmo-text-foreground"
            )}>
            <div className="plasmo-h-6 plasmo-w-6">{tab.icon}</div>
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
