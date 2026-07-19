"use client";

import { useState } from "react";

import { TopHeader } from "@/components/layout/TopHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { LogoutConfirmDialog } from "@/components/layout/LogoutConfirmDialog";
import { NavSheet } from "@/components/layout/NavSheet";
import { Sidebar } from "@/components/layout/Sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background md:pl-64 print:h-auto print:overflow-visible print:pl-0">
      <Sidebar />
      <TopHeader onMenuClick={() => setNavOpen(true)} />
      <main className="min-h-0 flex-1 overflow-y-auto pb-20 md:pb-12 print:overflow-visible print:pb-0">
        {/* main is the one true scroll container for every page. List pages
            pin their own header/stats/filters via `sticky top-0` on an inner
            wrapper rather than carving out a separate scroll region here —
            giving this wrapper a forced height caused other pages' bottom
            content to end up clipped behind the mobile bottom nav. */}
        <div className="mx-auto w-full max-w-[1440px] md:p-10">{children}</div>
      </main>
      <BottomNav />
      <NavSheet open={navOpen} onOpenChange={setNavOpen} />
      <LogoutConfirmDialog />
    </div>
  );
}
