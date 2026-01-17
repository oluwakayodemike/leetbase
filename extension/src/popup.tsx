import { useState } from "react"

import "~style.css"

import { Tabs } from "./features/popup/components/Tabs"
import { Footer } from "./features/popup/layout/Footer"
import { Header } from "./features/popup/layout/Header"
import { AutomationTab } from "./features/popup/tabs/AutomationTab"
import { ExtrasTab } from "./features/popup/tabs/ExtrasTab"
import { GitHubTab } from "./features/popup/tabs/GitHubTab"
import { StructureTab } from "./features/popup/tabs/StructureTab"

function IndexPopup() {
  const [activeTab, setActiveTab] = useState("github")

  const renderContent = () => {
    switch (activeTab) {
      case "github":
        return <GitHubTab />
      case "structure":
        return <StructureTab />
      case "automation":
        return <AutomationTab />
      case "extras":
        return <ExtrasTab />
      default:
        return <GitHubTab />
    }
  }

  const tabs = [
    {
      id: "github",
      label: "GitHub",
      icon: (
        <svg
          className="plasmo-w-full plasmo-h-full"
          fill="currentColor"
          viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      )
    },
    {
      id: "structure",
      label: "Struct",
      icon: (
        <svg
          className="plasmo-w-full plasmo-h-full"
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
      )
    },
    {
      id: "automation",
      label: "Auto",
      icon: (
        <svg
          className="plasmo-w-full plasmo-h-full"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
      )
    },
    {
      id: "extras",
      label: "Extras",
      icon: (
        <svg
          className="plasmo-w-full plasmo-h-full"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      )
    }
  ]

  return (
    <div className="plasmo-w-[360px] plasmo-h-[550px] plasmo-flex plasmo-flex-col plasmo-bg-gray-50 plasmo-font-sans plasmo-subpixel-antialiased">
      <Header />
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      <main className="plasmo-flex-1 plasmo-overflow-y-auto plasmo-scrollbar-thin plasmo-scrollbar-thumb-gray-200 plasmo-scrollbar-track-transparent">
        {renderContent()}
      </main>
      <Footer />
    </div>
  )
}

export default IndexPopup
