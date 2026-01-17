import { Clock, RefreshCw, Zap } from "lucide-react"
import React, { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/card"
import { Switch } from "../components/switch"

export const AutomationTab: React.FC = () => {
  const [autoSync, setAutoSync] = useState(true)
  const [syncDelay, setSyncDelay] = useState(false)

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Sync Settings</CardTitle>
          <CardDescription>Control when code is pushed</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-4">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <Zap className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">Auto Sync</p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Push immediately on acceptance
                </p>
              </div>
            </div>
            <Switch checked={autoSync} onCheckedChange={setAutoSync} />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <Clock className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">
                  Debounce Sync
                </p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Wait 10s before pushing
                </p>
              </div>
            </div>
            <Switch
              checked={syncDelay}
              onCheckedChange={setSyncDelay}
              disabled={!autoSync}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Manual Actions</CardTitle>
          <CardDescription>Triggers for manual control</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-cursor-pointer hover:plasmo-bg-secondary/50 plasmo-p-2 plasmo--mx-2 plasmo-rounded-md plasmo-transition-colors">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <RefreshCw className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">
                  Resync All Problems
                </p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Force update all local cache
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
