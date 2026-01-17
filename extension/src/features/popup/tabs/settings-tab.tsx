import { ExternalLink, Github, Moon, Shield, User } from "lucide-react"
import React, { useState } from "react"

import { Button } from "../components/buttton"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/card"
import { Switch } from "../components/switch"

export const SettingsTab = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [privacyMode, setPrivacyMode] = useState(false)

  // Mock toggle handler
  const toggleDarkMode = (checked: boolean) => {
    setDarkMode(checked)
    // TODO: Implement actual theme switching logic
  }

  return (
    <div className="plasmo-p-4 plasmo-space-y-4 plasmo-pb-20">
      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Account</CardTitle>
          <CardDescription>Manage your connected account</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-4">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-p-3 plasmo-bg-secondary/40 plasmo-rounded-lg plasmo-border plasmo-border-border/50">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-h-10 plasmo-w-10 plasmo-rounded-full plasmo-bg-primary/10 plasmo-flex plasmo-items-center plasmo-justify-center">
                <User className="plasmo-h-5 plasmo-w-5 plasmo-text-primary" />
              </div>
              <div>
                <p className="plasmo-text-sm plasmo-font-medium">Guest User</p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Not connected
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="plasmo-h-8">
              Connect
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Preferences</CardTitle>
          <CardDescription>Customize your experience</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-4">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
              <Moon className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              <span className="plasmo-text-sm plasmo-font-medium">
                Dark Mode
              </span>
            </div>
            <Switch checked={darkMode} onCheckedChange={toggleDarkMode} />
          </div>
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
              <Shield className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              <span className="plasmo-text-sm plasmo-font-medium">
                Privacy Mode
              </span>
            </div>
            <Switch checked={privacyMode} onCheckedChange={setPrivacyMode} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="plasmo-pt-6 plasmo-space-y-2">
          <Button
            variant="ghost"
            className="plasmo-w-full plasmo-justify-between plasmo-text-muted-foreground hover:plasmo-text-foreground plasmo-h-auto plasmo-py-2">
            <span className="plasmo-flex plasmo-items-center plasmo-gap-2">
              <Github className="plasmo-h-4 plasmo-w-4" />
              Source Code
            </span>
            <ExternalLink className="plasmo-h-3 plasmo-w-3" />
          </Button>
        </CardContent>
      </Card>

      <div className="plasmo-text-center plasmo-text-xs plasmo-text-muted-foreground plasmo-pt-2">
        LeetBase v0.0.1
      </div>
    </div>
  )
}
