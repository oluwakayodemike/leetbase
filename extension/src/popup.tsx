import React, { useState } from "react";
import { IoLogoGithub } from "react-icons/io";

import "./style.css";

import { Header } from "./features/popup/layout/header";
import { HomeTab } from "./features/popup/tabs/home-tab";
import { SettingsTab } from "./features/popup/tabs/settings-tab";

function IndexPopup() {
  const [view, setView] = useState<"home" | "settings">("home");

  return (
    <div className="plasmo-w-[360px] plasmo-h-[500px] plasmo-flex plasmo-flex-col plasmo-bg-background plasmo-font-sans plasmo-subpixel-antialiased plasmo-text-foreground">
      <Header view={view} onViewChange={setView} />
      <main className="plasmo-flex-1 plasmo-overflow-y-auto plasmo-scrollbar-thin plasmo-scrollbar-thumb-gray-200 plasmo-scrollbar-track-transparent">
        {view === "home" ? <HomeTab /> : <SettingsTab />}
      </main>
      <footer className="plasmo-flex-shrink-0 plasmo-bg-[#f0f9ff] plasmo-p-3 plasmo-text-center plasmo-border-t plasmo-border-[#e0f2fe]">
        <a
          href="https://github.com/Adedoyin-Emmanuel/leetbase"
          target="_blank"
          rel="noopener noreferrer"
          className="plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-2 plasmo-text-xs plasmo-font-medium plasmo-text-primary hover:plasmo-underline"
        >
          <IoLogoGithub className="plasmo-h-3 plasmo-w-3" />
          Contribute to this project on GitHub
        </a>
      </footer>
    </div>
  );
}

export default IndexPopup;
