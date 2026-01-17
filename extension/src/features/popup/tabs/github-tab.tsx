import { CheckCircle2, FolderGit2, Github } from "lucide-react"
import React, { useState } from "react"

import { Button } from "../components/buttton"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/card"

export const GithubTab: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (!isAuthenticated) {
    return (
      <div className="plasmo-p-4 plasmo-space-y-6">
        <div className="plasmo-text-center plasmo-space-y-2">
          <h2 className="plasmo-text-xl plasmo-font-bold">Connect to GitHub</h2>
          <p className="plasmo-text-muted-foreground plasmo-text-sm">
            Link your GitHub account to start syncing your LeetCode solutions
            automatically.
          </p>
        </div>

        <Card className="plasmo-border-dashed plasmo-border-2">
          <CardContent className="plasmo-pt-6 plasmo-space-y-4">
            <div className="plasmo-text-center">
              <Button
                className="plasmo-w-full plasmo-gap-2 plasmo-py-6"
                onClick={() => setIsAuthenticated(true)}>
                <Github className="plasmo-h-5 plasmo-w-5" />
                Authenticate with GitHub
              </Button>
              <p className="plasmo-mt-3 plasmo-text-xs plasmo-text-muted-foreground">
                We'll create a private repository for you.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="plasmo-p-4 plasmo-space-y-6">
      <Card>
        <CardHeader className="plasmo-pb-3">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <CardTitle className="plasmo-text-lg">Repository</CardTitle>
            <div className="plasmo-flex plasmo-items-center plasmo-gap-1 plasmo-bg-green-500/10 plasmo-text-green-600 plasmo-px-2 plasmo-py-0.5 plasmo-rounded-full plasmo-text-xs plasmo-font-medium">
              <CheckCircle2 className="plasmo-h-3 plasmo-w-3" />
              Connected
            </div>
          </div>
          <CardDescription>Your solutions are being synced.</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-4">
          <div className="plasmo-flex plasmo-items-center plasmo-gap-3 plasmo-p-3 plasmo-bg-secondary plasmo-rounded-lg">
            <div className="plasmo-h-10 plasmo-w-10 plasmo-bg-background plasmo-rounded-md plasmo-flex plasmo-items-center plasmo-justify-center plasmo-border plasmo-border-border">
              <FolderGit2 className="plasmo-h-5 plasmo-w-5 plasmo-text-muted-foreground" />
            </div>
            <div>
              <p className="plasmo-text-sm plasmo-font-medium">
                Adedoyin-Emmanuel/leetbase
              </p>
              <p className="plasmo-text-xs plasmo-text-muted-foreground">
                Last synced: Just now
              </p>
            </div>
          </div>

          <div className="plasmo-grid plasmo-grid-cols-3 plasmo-gap-2">
            <div className="plasmo-bg-secondary/50 plasmo-p-2 plasmo-rounded-md plasmo-text-center">
              <span className="plasmo-block plasmo-text-xl plasmo-font-bold plasmo-text-primary">
                15
              </span>
              <span className="plasmo-text-[10px] plasmo-uppercase plasmo-tracking-wider plasmo-text-muted-foreground">
                Easy
              </span>
            </div>
            <div className="plasmo-bg-secondary/50 plasmo-p-2 plasmo-rounded-md plasmo-text-center">
              <span className="plasmo-block plasmo-text-xl plasmo-font-bold plasmo-text-primary">
                7
              </span>
              <span className="plasmo-text-[10px] plasmo-uppercase plasmo-tracking-wider plasmo-text-muted-foreground">
                Medium
              </span>
            </div>
            <div className="plasmo-bg-secondary/50 plasmo-p-2 plasmo-rounded-md plasmo-text-center">
              <span className="plasmo-block plasmo-text-xl plasmo-font-bold plasmo-text-primary">
                3
              </span>
              <span className="plasmo-text-[10px] plasmo-uppercase plasmo-tracking-wider plasmo-text-muted-foreground">
                Hard
              </span>
            </div>
          </div>

          <Button
            variant="outline"
            className="plasmo-w-full plasmo-text-xs plasmo-h-8">
            View Repository
          </Button>
        </CardContent>
      </Card>

      <div className="plasmo-text-center plasmo-text-xs plasmo-text-muted-foreground">
        Signed in as <b>Adedoyin Emmanuel</b>
      </div>
    </div>
  )
}
