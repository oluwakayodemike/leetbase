import React, { useState } from "react"

import { Button } from "../components/buttton"
import { Card, CardContent } from "../components/card"

export const HomeTab: React.FC = () => {
  // TODO: Replace with real state management
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [token, setToken] = useState("")

  if (!isAuthenticated) {
    return (
      <div className="plasmo-p-4 plasmo-space-y-6">
        <div className="plasmo-text-center plasmo-space-y-2">
          <h2 className="plasmo-text-xl plasmo-font-bold">
            Welcome to LeetBase
          </h2>
          <p className="plasmo-text-muted-foreground plasmo-text-sm">
            Connect your GitHub account to start tracking your LeetCode
            progress.
          </p>
        </div>

        <Card>
          <CardContent className="plasmo-pt-6 plasmo-space-y-4">
            <div className="plasmo-text-center">
              <Button
                className="plasmo-w-full plasmo-bg-[#24292F] plasmo-hover:plasmo-bg-[#24292F]/90 plasmo-text-white plasmo-font-semibold plasmo-py-6"
                onClick={() => setIsAuthenticated(true)}>
                <svg
                  className="plasmo-mr-2 plasmo-h-5 plasmo-w-5"
                  aria-hidden="true"
                  fill="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
                Authenticate with GitHub
              </Button>
              <p className="plasmo-mt-3 plasmo-text-xs plasmo-text-muted-foreground">
                This will open a new window to authorize LeetBase
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="plasmo-p-4 plasmo-space-y-6">
      {/* Stats Card */}
      <div className="plasmo-bg-secondary/30 plasmo-rounded-2xl plasmo-p-6 plasmo-border plasmo-border-border">
        <div className="plasmo-grid plasmo-grid-cols-3 plasmo-gap-4 plasmo-text-center plasmo-mb-6">
          <div>
            <div className="plasmo-text-sm plasmo-font-medium plasmo-text-muted-foreground plasmo-mb-1">
              Easy
            </div>
            <div className="plasmo-text-3xl plasmo-font-bold plasmo-text-foreground">
              15
            </div>
          </div>
          <div>
            <div className="plasmo-text-sm plasmo-font-medium plasmo-text-muted-foreground plasmo-mb-1">
              Medium
            </div>
            <div className="plasmo-text-3xl plasmo-font-bold plasmo-text-foreground">
              7
            </div>
          </div>
          <div>
            <div className="plasmo-text-sm plasmo-font-medium plasmo-text-muted-foreground plasmo-mb-1">
              Hard
            </div>
            <div className="plasmo-text-3xl plasmo-font-bold plasmo-text-foreground">
              3
            </div>
          </div>
        </div>
        <div className="plasmo-flex plasmo-justify-center">
          <a
            href="#"
            className="plasmo-inline-flex plasmo-items-center plasmo-text-sm plasmo-font-medium plasmo-text-blue-600 plasmo-hover:plasmo-underline">
            <svg
              className="plasmo-w-4 plasmo-h-4 plasmo-mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            Show your repository
          </a>
        </div>
      </div>
    </div>
  )
}
