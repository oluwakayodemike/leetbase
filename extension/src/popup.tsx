import { Toaster } from "react-hot-toast";
import React, { useEffect, useState } from "react";

import "./style.css";
import { Footer } from "~layout/footer";
import { Header } from "~layout/header";
import { HomeTab } from "~tabs/home-tab";
import { useAuth } from "~hooks/use-auth";
import { SettingsTab } from "~tabs/settings-tab";

function IndexPopup() {
  const [view, setView] = useState<"home" | "settings">("home");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated && view === "settings") {
      setView("home");
    }
  }, [isAuthenticated, view]);

  return (
    <div className="plasmo-w-[360px] plasmo-h-[500px] plasmo-flex plasmo-flex-col plasmo-bg-background plasmo-font-sans plasmo-subpixel-antialiased plasmo-text-foreground">
      <Header view={view} onViewChange={setView} />
      <main className="plasmo-flex-1 plasmo-overflow-y-auto plasmo-scrollbar-thin plasmo-scrollbar-thumb-gray-200 plasmo-scrollbar-track-transparent">
        <Toaster />
        {view === "home" ? <HomeTab /> : <SettingsTab onUnlink={() => setView("home")} />}
      </main>
      <Footer />
    </div>
  );
}

export default IndexPopup;
