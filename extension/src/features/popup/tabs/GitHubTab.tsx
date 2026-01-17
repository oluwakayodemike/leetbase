import React, { useState } from "react"

import { Button } from "../components/Button"
import { Card } from "../components/Card"
import { Input } from "../components/Input"

export const GitHubTab: React.FC = () => {
  const [token, setToken] = useState("")
  const [repo, setRepo] = useState("leetbase-solutions")

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <div className="plasmo-bg-blue-50 plasmo-flex plasmo-p-3 plasmo-rounded-lg plasmo-border plasmo-border-blue-100">
        <div className="plasmo-flex-shrink-0">
          <svg
            className="plasmo-h-5 plasmo-w-5 plasmo-text-blue-400"
            viewBox="0 0 20 20"
            fill="currentColor">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="plasmo-ml-3">
          <p className="plasmo-text-xs plasmo-text-blue-700">
            Create a Personal Access Token with <strong>repo</strong> scope to
            sync your solutions.
          </p>
        </div>
      </div>

      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Authentication
        </h3>
        <div className="plasmo-space-y-4">
          <Input
            label="Personal Access Token"
            type="password"
            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            icon={
              <svg
                className="plasmo-w-4 plasmo-h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 11l-2.293 2.293a1 1 0 01-1.414 0l-1.586-1.586a1 1 0 010-1.414l5.742-5.742A6 6 0 0121.5 9z"
                />
              </svg>
            }
          />
          <Button fullWidth>Connect to GitHub</Button>
        </div>
      </Card>

      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Repository Configuration
        </h3>
        <div className="plasmo-space-y-4">
          <Input
            label="Repository Name"
            placeholder="e.g. my-leetcode-solutions"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            icon={
              <svg
                className="plasmo-w-4 plasmo-h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                />
              </svg>
            }
          />
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-bg-gray-50 plasmo-px-3 plasmo-py-2 plasmo-rounded-md">
            <span className="plasmo-text-xs plasmo-text-gray-500">
              Visibility
            </span>
            <span className="plasmo-inline-flex plasmo-items-center plasmo-px-2 plasmo-py-0.5 plasmo-rounded plasmo-text-xs plasmo-font-medium plasmo-bg-gray-100 plasmo-text-gray-800">
              Private
            </span>
          </div>
          <Button variant="secondary" fullWidth disabled>
            Link Repository
          </Button>
        </div>
      </Card>
    </div>
  )
}
