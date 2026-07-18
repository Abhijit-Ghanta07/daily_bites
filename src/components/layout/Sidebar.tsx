"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Utensils } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useLogout";
import { useRole } from "@/hooks/useRole";
import { getActiveNavHref, getNavItems } from "@/lib/nav-items";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const logout = useLogout();
  const role = useRole();
  const navItems = getNavItems(role);
  const activeHref = getActiveNavHref(pathname, navItems);

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface-container-lowest md:flex print:hidden">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-5">
        <Utensils className="size-5 shrink-0 text-primary" />
        <span className="headline-sm text-primary">Daily Bites</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {navItems.map((item) => {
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
