import React, { useState } from "react"

import { Card } from "../components/Card"
import { Toggle } from "../components/Toggle"

export const AutomationTab: React.FC = () => {
  const [autoSync, setAutoSync] = useState(true)
  const [pushMain, setPushMain] = useState(true)
  const [delay, setDelay] = useState("0")

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Sync Settings
        </h3>
        <div className="plasmo-divide-y plasmo-divide-gray-100">
          <Toggle
            label="Auto-Sync on Success"
            description="Automatically upload when you submit a correct solution"
            checked={autoSync}
            onChange={setAutoSync}
          />
          <Toggle
            label="Push to Default Branch"
            description="Push directly to main/master without creating a PR"
            checked={pushMain}
            onChange={setPushMain}
          />
        </div>
      </Card>

      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Behavior
        </h3>
        <div className="plasmo-space-y-3">
          <label className="plasmo-block plasmo-text-sm plasmo-font-medium plasmo-text-gray-700">
            Sync Delay (seconds)
          </label>
          <select
            value={delay}
            onChange={(e) => setDelay(e.target.value)}
            className="plasmo-block plasmo-w-full plasmo-rounded-md plasmo-border-gray-300 plasmo-py-2 plasmo-pl-3 plasmo-pr-10 plasmo-text-sm plasmo-focus:plasmo-border-brand-500 plasmo-focus:plasmo-outline-none plasmo-focus:plasmo-ring-brand-500">
            <option value="0">Instant</option>
            <option value="5">5 Seconds</option>
            <option value="10">10 Seconds</option>
            <option value="30">30 Seconds</option>
          </select>
          <p className="plasmo-text-xs plasmo-text-gray-500">
            Add a delay if you tend to make quick edits after submission.
          </p>
        </div>
      </Card>
    </div>
  )
}
