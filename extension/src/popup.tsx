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
    <div className="w-[360px] h-[500px] flex flex-col bg-background font-sans subpixel-antialiased text-foreground">
      <Header view={view} onViewChange={setView} />
      <main className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
        <Toaster />
        {view === "home" ? <HomeTab /> : <SettingsTab onUnlink={() => setView("home")} />}
      </main>
      <Footer />
    </div>
  );
}

export default IndexPopup;
