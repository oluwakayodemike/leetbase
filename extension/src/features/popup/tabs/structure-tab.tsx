import { FileCode, FolderTree, Layers } from "lucide-react"
import React, { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/card"
import { Switch } from "../components/switch"

export const StructureTab: React.FC = () => {
  const [groupByDifficulty, setGroupByDifficulty] = useState(true)
  const [includeProblemDescription, setIncludeProblemDescription] =
    useState(true)

  return (
    <div className="plasmo-p-4 plasmo-space-y-4">
      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">Folder Structure</CardTitle>
          <CardDescription>Organize how your code is saved</CardDescription>
        </CardHeader>
        <CardContent className="plasmo-space-y-4">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <FolderTree className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">
                  Group by Difficulty
                </p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Easy / Medium / Hard folders
                </p>
              </div>
            </div>
            <Switch
              checked={groupByDifficulty}
              onCheckedChange={setGroupByDifficulty}
            />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <Layers className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">
                  Group by Language
                </p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Python / Java / C++ folders
                </p>
              </div>
            </div>
            <Switch checked={false} disabled />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="plasmo-pb-3">
          <CardTitle className="plasmo-text-lg">File Content</CardTitle>
          <CardDescription>What goes inside the repository</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div className="plasmo-p-2 plasmo-bg-secondary plasmo-rounded-md">
                <FileCode className="plasmo-h-4 plasmo-w-4 plasmo-text-muted-foreground" />
              </div>
              <div className="plasmo-space-y-0.5">
                <p className="plasmo-text-sm plasmo-font-medium">README.md</p>
                <p className="plasmo-text-xs plasmo-text-muted-foreground">
                  Include problem description
                </p>
              </div>
            </div>
            <Switch
              checked={includeProblemDescription}
              onCheckedChange={setIncludeProblemDescription}
            />
          </div>
        </CardContent>
      </Card>

      <div className="plasmo-rounded-lg plasmo-bg-secondary/30 plasmo-p-3 plasmo-border plasmo-border-dashed plasmo-border-border">
        <p className="plasmo-text-xs plasmo-text-muted-foreground plasmo-text-center">
          Preview: <br />
          <span className="plasmo-font-mono plasmo-text-foreground">
            /{groupByDifficulty ? "Easy/" : ""}Two-Sum/Solution.py
          </span>
        </p>
      </div>
    </div>
  )
}
