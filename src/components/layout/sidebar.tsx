"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  PlusCircle,
  Briefcase,
  History,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Create Poster", href: "/create", icon: PlusCircle },
  { name: "My Brands", href: "/brands", icon: Briefcase },
  { name: "History", href: "/history", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) => {
    return NAV_ITEMS.map((item) => {
      const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
      const isNarrow = collapsed && !isMobile;
      return (
        <Link
          key={item.name}
          href={item.href}
          title={isNarrow ? item.name : undefined}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
            isActive
              ? "bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/20"
              : "text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] hover:text-[var(--color-sidebar-text-active)]",
            isNarrow && "justify-center px-0"
          )}
        >
          <item.icon className="w-5 h-5 flex-shrink-0" />
          {!isNarrow && <span>{item.name}</span>}
        </Link>
      );
    });
  };

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar (Drawer Overlay) */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 w-64 bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border)] z-55 flex flex-col md:hidden transition-transform duration-300 ease-in-out",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center transition-transform group-hover:scale-105">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white tracking-wide">
              Poster<span className="text-[var(--color-primary-light)]">AI</span>
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            className="text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {renderNavLinks(true)}
        </nav>

        {/* User Area */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white font-medium text-sm">
              U
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">User Name</p>
              <p className="text-xs text-[var(--color-sidebar-text)] truncate">user@example.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Desktop Sidebar (Sticky/flex item in normal document flow) */}
      <aside
        className={cn(
          "hidden md:flex md:flex-col sticky top-0 h-screen bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border)] z-40 transition-all duration-300 ease-in-out flex-shrink-0",
          collapsed ? "w-20" : "w-64"
        )}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          {!collapsed ? (
            <>
              <Link href="/dashboard" className="flex items-center gap-2 group overflow-hidden">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center transition-transform group-hover:scale-105 flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white tracking-wide truncate">
                  Poster<span className="text-[var(--color-primary-light)]">AI</span>
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCollapsed(true)}
                className="text-white hover:bg-white/10 flex-shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <div className="w-full flex justify-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCollapsed(false)}
                className="text-white hover:bg-white/10"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {renderNavLinks(false)}
        </nav>

        {/* User Area */}
        <div className="p-4 border-t border-white/10">
          <div className={cn("flex items-center gap-3 px-3 py-2", collapsed && "justify-center px-0")}>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white font-medium text-sm flex-shrink-0">
              U
            </div>
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">User Name</p>
                <p className="text-xs text-[var(--color-sidebar-text)] truncate">user@example.com</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
