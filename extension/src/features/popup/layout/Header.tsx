import { Github } from "lucide-react"
import React from "react"

export const Header = () => {
  return (
    <header className="plasmo-flex plasmo-items-center plasmo-justify-center plasmo-h-14 plasmo-border-b plasmo-border-border plasmo-bg-background/95 plasmo-backdrop-blur plasmo-supports-[backdrop-filter]:plasmo-bg-background/60 plasmo-flex-shrink-0">
      <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
        <div className="plasmo-bg-primary/10 plasmo-p-1.5 plasmo-rounded-lg">
          <Github className="plasmo-h-5 plasmo-w-5 plasmo-text-primary" />
        </div>
        <h1 className="plasmo-font-bold plasmo-text-lg plasmo-tracking-tight">
          LeetBase
        </h1>
      </div>
    </header>
  )
}

export default Header
