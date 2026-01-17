import React, { useState } from "react"

import { Card } from "../components/Card"
import { Toggle } from "../components/Toggle"

export const StructureTab: React.FC = () => {
  const [groupByDifficulty, setGroupByDifficulty] = useState(true)
  const [separateLanguages, setSeparateLanguages] = useState(false)

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <Card className="plasmo-p-4">
        <h3 className="plasmo-text-sm plasmo-font-bold plasmo-text-gray-900 plasmo-mb-4">
          Directory Structure
        </h3>
        <div className="plasmo-divide-y plasmo-divide-gray-100">
          <Toggle
            label="Group by Difficulty"
            description="Organize solutions into Easy, Medium, Hard folders"
            checked={groupByDifficulty}
            onChange={setGroupByDifficulty}
          />
          <Toggle
            label="Separate by Language"
            description="Create subfolders for each programming language"
            checked={separateLanguages}
            onChange={setSeparateLanguages}
          />
        </div>
      </Card>

      <div className="plasmo-mt-4">
        <label className="plasmo-block plasmo-text-xs plasmo-font-medium plasmo-text-gray-500 plasmo-mb-2 pl-1">
          PREVIEW
        </label>
        <div className="plasmo-bg-gray-900 plasmo-rounded-xl plasmo-p-4 plasmo-text-xs plasmo-text-gray-300 plasmo-font-mono plasmo-shadow-inner">
          <div className="plasmo-flex plasmo-items-center plasmo-mb-1">
            <svg
              className="plasmo-w-4 plasmo-h-4 plasmo-mr-2 plasmo-text-gray-500"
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
            <span>leetbase-solutions</span>
          </div>
          <div className="plasmo-pl-4 plasmo-border-l plasmo-border-gray-700 plasmo-ml-2 plasmo-space-y-1">
            {groupByDifficulty ? (
              <>
                <div className="plasmo-flex plasmo-items-center">
                  <svg
                    className="plasmo-w-4 plasmo-h-4 plasmo-mr-2 plasmo-text-brand-500"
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
                  <span>Easy</span>
                </div>
                <div className="plasmo-pl-4 plasmo-border-l plasmo-border-gray-700 plasmo-ml-2">
                  <div className="plasmo-flex plasmo-items-center">
                    <svg
                      className="plasmo-w-4 plasmo-h-4 plasmo-mr-2 plasmo-text-brand-500"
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
                    <span>001-two-sum</span>
                  </div>
                  <div className="plasmo-pl-4 plasmo-border-l plasmo-border-gray-700 plasmo-ml-2">
                    <span className="plasmo-block plasmo-text-green-400">
                      solution.py
                    </span>
                    <span className="plasmo-block plasmo-text-blue-400">
                      README.md
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="plasmo-flex plasmo-items-center">
                <svg
                  className="plasmo-w-4 plasmo-h-4 plasmo-mr-2 plasmo-text-brand-500"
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
                <span>001-two-sum</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
