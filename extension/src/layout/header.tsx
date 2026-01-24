import React from "react"
import { ArrowLeft, Settings, Zap } from "lucide-react"

import { Button } from "../components/buttton"

interface HeaderProps {
  view: "home" | "settings"
  onViewChange: (view: "home" | "settings") => void
}

export const Header = ({ view, onViewChange }: HeaderProps) => {
  if (view === "settings") {
    return (
      <header className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-h-14 plasmo-px-4 plasmo-border-b plasmo-border-border plasmo-bg-background/95 plasmo-backdrop-blur plasmo-supports-[backdrop-filter]:plasmo-bg-background/60 plasmo-flex-shrink-0">
        <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="plasmo-h-8 plasmo-w-8"
            onClick={() => onViewChange("home")}>
            <ArrowLeft className="plasmo-h-4 plasmo-w-4" />
          </Button>
          <h1 className="plasmo-font-bold plasmo-text-lg plasmo-tracking-tight">
            Settings
          </h1>
        </div>
      </header>
    )
  }

  return (
    <header className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-h-14 plasmo-px-4 plasmo-border-b plasmo-border-border plasmo-bg-background/95 plasmo-backdrop-blur plasmo-supports-[backdrop-filter]:plasmo-bg-background/60 plasmo-flex-shrink-0">
      <div className="plasmo-flex plasmo-items-center plasmo-gap-1">
        <div className="plasmo-bg-primary/10 plasmo-p-1.5 plasmo-rounded-lg">
          <Zap
            className="plasmo-h-5 plasmo-w-5 plasmo-text-primary"
            fill="currentColor"
          />
        </div>
        <h1 className="plasmo-font-bold plasmo-text-lg plasmo-tracking-tight">
          LeetBase
        </h1>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="plasmo-h-8 plasmo-w-8"
        onClick={() => onViewChange("settings")}>
        <Settings className="plasmo-h-4 plasmo-w-4" />
      </Button>
    </header>
  )
}

export default Header
