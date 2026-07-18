"use client";

import { useState } from "react";

import { TopHeader } from "@/components/layout/TopHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { NavSheet } from "@/components/layout/NavSheet";
import { Sidebar } from "@/components/layout/Sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background md:pl-64">
      <Sidebar />
      <TopHeader onMenuClick={() => setNavOpen(true)} />
      <main className="flex-1 pb-20 md:pb-12">
        <div className="mx-auto w-full max-w-[1440px] md:p-10">{children}</div>
      </main>
      <BottomNav />
      <NavSheet open={navOpen} onOpenChange={setNavOpen} />
    </div>
  );
}
