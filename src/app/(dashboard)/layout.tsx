"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
        mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen} 
      />
      <div className="flex-1 flex flex-col min-h-screen w-full overflow-x-hidden">
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto animate-fade-in overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
