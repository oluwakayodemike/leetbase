import { Toaster } from "react-hot-toast";
import React, { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./style.css";
import { Footer } from "~layout/footer";
import { Header } from "~layout/header";
import { HomeTab } from "~tabs/home-tab";
import { useAuth } from "~hooks/use-auth";
import { SettingsTab } from "~tabs/settings-tab";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: 1,
    },
  },
});

function IndexPopup() {
  const [view, setView] = useState<"home" | "settings">("home");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated && view === "settings") {
      setView("home");
    }
  }, [isAuthenticated, view]);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-center" />
      <div className="w-[360px] h-[500px] flex flex-col bg-background font-sans subpixel-antialiased text-foreground">
        <Header view={view} onViewChange={setView} />
        <main className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
          {view === "home" ? (
            <HomeTab />
          ) : (
            <SettingsTab onUnlink={() => setView("home")} onViewChange={setView} />
          )}
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}

export default IndexPopup;
