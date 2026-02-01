import React from "react";
import { ArrowLeft, Settings } from "lucide-react";

import { useAuth } from "~hooks/use-auth";
import { Button } from "~components/buttton";
import Logo from "data-base64:~../assets/icon.png";

interface HeaderProps {
  view: "home" | "settings";
  onViewChange: (view: "home" | "settings") => void;
}

export const Header = ({ view, onViewChange }: HeaderProps) => {
  if (view === "settings") {
    return (
      <header className="flex items-center justify-between h-14 px-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-md hover:bg-gray-100"
            onClick={() => onViewChange("home")}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="font-bold text-lg tracking-tight">Settings</h1>
        </div>
      </header>
    );
  }

  const { isAuthenticated } = useAuth();

  return (
    <header className="flex items-center justify-between h-14 px-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex-shrink-0">
      <div className="flex items-center gap-1">
        <img src={Logo} alt="Logo" className="size-5" />
        <h1 className="font-bold text-lg tracking-tight">LeetBase</h1>
      </div>
      {isAuthenticated && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-md hover:bg-gray-100"
          onClick={() => onViewChange("settings")}
        >
          <Settings className="h-4 w-4" />
        </Button>
      )}
    </header>
  );
};

export default Header;
