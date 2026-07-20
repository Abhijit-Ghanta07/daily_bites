"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Utensils } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLogout } from "@/hooks/useLogout";
import { useRole } from "@/hooks/useRole";
import { getActiveNavHref, getNavItems } from "@/lib/nav-items";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const logout = useLogout();
  const role = useRole();

  // See BottomNav for why a null role renders a skeleton rather than a
  // fallback role's list — different roles' item lists don't line up
  // label-for-label, so a fallback would flash the wrong labels.
  const navItems = role ? getNavItems(role) : null;
  const activeHref = navItems ? getActiveNavHref(pathname, navItems) : null;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface-container-lowest md:flex print:hidden">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-5">
        <Utensils className="size-5 shrink-0 text-primary" />
        <span className="headline-sm text-primary">Daily Bites</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {!navItems
          ? Array.from({ length: 7 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3 px-3 py-2">
                <Skeleton className="size-5 rounded-full" />
                <Skeleton className="h-3.5 w-24 rounded-full" />
              </div>
            ))
          : navItems.map((item) => {
              const active = item.href === activeHref;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "body-md flex items-center gap-3 rounded-md px-3 py-2 transition-colors",
                    active
                      ? "bg-primary-container/10 text-primary"
                      : "text-on-surface-variant hover:bg-accent hover:text-on-surface"
                  )}
                >
                  <Icon className="size-5" />
                  {item.label}
                </Link>
              );
            })}
      </nav>

      <div className="shrink-0 border-t border-border p-3">
        <Button variant="destructive" className="h-11 w-full" onClick={logout}>
          <LogOut className="size-4" />
          Log Out
        </Button>
      </div>
    </aside>
  );
}
