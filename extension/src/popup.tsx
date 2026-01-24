import React, { useState } from "react";
import { Toaster } from "react-hot-toast";

import "./style.css";
import { Footer } from "~features/popup/layout/footer";
import { Header } from "./features/popup/layout/header";
import { HomeTab } from "./features/popup/tabs/home-tab";
import { SettingsTab } from "./features/popup/tabs/settings-tab";

function IndexPopup() {
  const [view, setView] = useState<"home" | "settings">("home");

  return (
    <div className="plasmo-w-[360px] plasmo-h-[500px] plasmo-flex plasmo-flex-col plasmo-bg-background plasmo-font-sans plasmo-subpixel-antialiased plasmo-text-foreground">
      <Header view={view} onViewChange={setView} />
      <main className="plasmo-flex-1 plasmo-overflow-y-auto plasmo-scrollbar-thin plasmo-scrollbar-thumb-gray-200 plasmo-scrollbar-track-transparent">
        <Toaster />
        {view === "home" ? <HomeTab /> : <SettingsTab />}
      </main>
      <Footer />
    </div>
  );
}

export default IndexPopup;
