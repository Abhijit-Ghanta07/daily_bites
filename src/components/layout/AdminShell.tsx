"use client";

import { useState } from "react";

import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { AdminTopBar } from "@/components/layout/AdminTopBar";
import { LogoutConfirmDialog } from "@/components/layout/LogoutConfirmDialog";
import { NavSheet } from "@/components/layout/NavSheet";

// Desktop-first shell for the admin console: a persistent sidebar (unlike
// the vendor/staff DashboardShell, there's no bottom tab bar) with a
// slide-out NavSheet as the small-screen fallback only.
export function AdminShell({ children }: { children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background md:pl-64 print:h-auto print:overflow-visible print:pl-0">
      <AdminSidebar />
      <AdminTopBar onMenuClick={() => setNavOpen(true)} />
      <main className="min-h-0 flex-1 overflow-y-auto print:overflow-visible">
        <div className="mx-auto w-full max-w-[1600px] p-4 md:p-8">{children}</div>
      </main>
      <NavSheet open={navOpen} onOpenChange={setNavOpen} />
      <LogoutConfirmDialog />
    </div>
  );
}
