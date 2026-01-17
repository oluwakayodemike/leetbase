import { FolderTree, Github, Package, Zap } from "lucide-react"
import React, { useState } from "react"

import "./style.css"

import { Tabs } from "./features/popup/components/tabs"
import { Header } from "./features/popup/layout/header"
import { AutomationTab } from "./features/popup/tabs/automation-tab"
import { ExtrasTab } from "./features/popup/tabs/extras-tab"
import { GithubTab } from "./features/popup/tabs/github-tab"
import { StructureTab } from "./features/popup/tabs/structure-tab"

function IndexPopup() {
  const [activeTab, setActiveTab] = useState("github")

  const renderContent = () => {
    switch (activeTab) {
      case "github":
        return <GithubTab />
      case "structure":
        return <StructureTab />
      case "automation":
        return <AutomationTab />
      case "extras":
        return <ExtrasTab />
      default:
        return <GithubTab />
    }
  }

  const tabs = [
    {
      id: "github",
      label: "GitHub",
      icon: <Github className="plasmo-w-full plasmo-h-full" />
    },
    {
      id: "structure",
      label: "Structure",
      icon: <FolderTree className="plasmo-w-full plasmo-h-full" />
    },
    {
      id: "automation",
      label: "Automation",
      icon: <Zap className="plasmo-w-full plasmo-h-full" />
    },
    {
      id: "extras",
      label: "Extras",
      icon: <Package className="plasmo-w-full plasmo-h-full" />
    }
  ]

  return (
    <div className="plasmo-w-[360px] plasmo-h-[500px] plasmo-flex plasmo-flex-col plasmo-bg-background plasmo-font-sans plasmo-subpixel-antialiased plasmo-text-foreground">
      <Header />
      <main className="plasmo-flex-1 plasmo-overflow-y-auto plasmo-scrollbar-thin plasmo-scrollbar-thumb-gray-200 plasmo-scrollbar-track-transparent">
        {renderContent()}
      </main>
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
    </div>
  )
}

export default IndexPopup
