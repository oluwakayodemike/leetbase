import { ExternalLink, StickyNote, Youtube } from "lucide-react"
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

export const ExtrasTab: React.FC = () => {
  const [showYoutube, setShowYoutube] = useState(true)

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Content Injection</CardTitle>
          <CardDescription>Enhance LeetCode UI</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-4">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <Youtube className="plasmo-h-4 plasmo-w-4 plasmo-text-red-500" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">
                  Video Solutions
                </p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Embed top YouTube videos
                </p>
              </div>
            </div>
            <Switch checked={showYoutube} onCheckedChange={setShowYoutube} />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <StickyNote className="plasmo-h-4 plasmo-w-4 plasmo-text-yellow-500" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">AI Hints</p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Show helpful hints button
                </p>
              </div>
            </div>
            <Switch checked={false} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Resources</CardTitle>
          <CardDescription>Helpful links</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-2">
          <Button
            variant="ghost"
            className="plasmo-w-full plasmo-justify-start plasmo-gap-2 plasmo-h-auto plasmo-py-2">
            <ExternalLink className="plasmo-h-4 plasmo-w-4" />
            <span>LeetBase Documentation</span>
          </Button>
          <Button
            variant="ghost"
            className="plasmo-w-full plasmo-justify-start plasmo-gap-2 plasmo-h-auto plasmo-py-2">
            <ExternalLink className="plasmo-h-4 plasmo-w-4" />
            <span>Report an Issue</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
