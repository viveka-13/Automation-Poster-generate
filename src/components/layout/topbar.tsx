"use client";

import { useState } from "react";
import { Menu, Bell, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
      {/* Mobile Menu Button */}
      <div className="flex items-center md:hidden">
        <Button variant="ghost" size="icon" className="mr-2" onClick={onMenuClick}>
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      {/* Spacer for desktop (sidebar takes left side) */}
      <div className="hidden md:block flex-1" />

      {/* Right Side Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          title="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[var(--color-error)]" />
        </Button>
        <div className="ml-2 md:hidden">
          <Avatar size="sm" fallback="U" />
        </div>
      </div>
    </header>
  );
}
