import React from "react"

import { Button } from "../components/Button"

export const Footer: React.FC = () => {
  return (
    <footer className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-px-4 plasmo-py-3 plasmo-bg-gray-50 plasmo-border-t plasmo-border-gray-200">
      <span className="plasmo-text-xs plasmo-text-gray-500">v0.0.1</span>
      <div className="plasmo-flex plasmo-space-x-2">
        <a
          href="https://github.com/Adedoyin-Emmanuel/leetbase"
          target="_blank"
          rel="noopener noreferrer"
          className="plasmo-text-xs plasmo-text-gray-500 plasmo-hover:plasmo-text-brand-600 plasmo-transition-colors">
          GitHub
        </a>
        <span className="plasmo-text-gray-300">|</span>
        <a
          href="#"
          className="plasmo-text-xs plasmo-text-gray-500 plasmo-hover:plasmo-text-brand-600 plasmo-transition-colors">
          Support
        </a>
      </div>
    </footer>
  )
}
