import React, { useState } from "react"

import { Card } from "../components/Card"
import { Toggle } from "../components/Toggle"

export const ExtrasTab: React.FC = () => {
  const [youtube, setYoutube] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [analytics, setAnalytics] = useState(true)

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <div className="plasmo-bg-gradient-to-r plasmo-from-indigo-500 plasmo-to-purple-500 plasmo-p-4 plasmo-rounded-xl plasmo-text-white plasmo-relative plasmo-overflow-hidden">
        <div className="plasmo-relative plasmo-z-10">
          <h4 className="plasmo-text-sm plasmo-font-bold">Upgrade to Pro</h4>
          <p className="plasmo-text-xs plasmo-text-indigo-100 plasmo-mt-1 plasmo-mb-3">
            Unlock advanced statistics, AI explanations, and cloud backup.
          </p>
          <button className="plasmo-bg-white plasmo-text-indigo-600 plasmo-px-3 plasmo-py-1.5 plasmo-rounded-md plasmo-text-xs plasmo-font-bold plasmo-shadow-sm hover:plasmo-bg-indigo-50">
            View Plans
          </button>
        </div>
        <div className="plasmo-absolute plasmo-right-0 plasmo-top-0 plasmo-opacity-10 plasmo-transform plasmo-translate-x-4 plasmo-translate-y-[-10px]">
          <svg
            className="plasmo-w-24 plasmo-h-24"
            fill="currentColor"
            viewBox="0 0 20 20">
            <path d="M13 7h-6l4 5.342a1 1 0 01-1.353 1.341L5 11l4-5.341A1 1 0 0110.353 4.341L13 7z" />
          </svg>
        </div>
      </div>

      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Enhancements
        </h3>
        <div className="plasmo-divide-y plasmo-divide-gray-100">
          <Toggle
            label="Show Solution Resources"
            description="Display top YouTube video guides for the current problem"
            checked={youtube}
            onChange={setYoutube}
          />
          <Toggle
            label="Extension Dark Mode"
            description="Force dark mode for the extension popup"
            checked={darkMode}
            onChange={setDarkMode}
          />
        </div>
      </Card>

      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Privacy
        </h3>
        <Toggle
          label="Anonymous Analytics"
          description="Help us improve by sending anonymous usage data"
          checked={analytics}
          onChange={setAnalytics}
        />
      </Card>
    </div>
  )
}
