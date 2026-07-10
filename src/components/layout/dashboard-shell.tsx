"use client";

import { useState } from "react";

import { TopHeader } from "@/components/layout/top-header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { NavSheet } from "@/components/layout/nav-sheet";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <TopHeader onMenuClick={() => setNavOpen(true)} />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <BottomNav onMoreClick={() => setNavOpen(true)} />
      <NavSheet open={navOpen} onOpenChange={setNavOpen} />
    </div>
  );
}
