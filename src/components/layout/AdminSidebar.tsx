"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  History,
  LayoutDashboard,
  LogOut,
  Receipt,
  ShieldCheck,
  Truck,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useLogout";
import { getActiveNavHref, type NavItem } from "@/lib/nav-items";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const SECTIONS: { label: string; items: NavItem[] }[] = [
  {
    label: "Admin",
    items: [{ label: "Vendors & Staff", href: ROUTES.ADMIN.USERS, icon: ShieldCheck }],
  },
  {
    label: "Business",
    items: [
      { label: "Dashboard", href: ROUTES.VENDOR.DASHBOARD, icon: LayoutDashboard },
      { label: "Customers", href: ROUTES.VENDOR.CUSTOMERS, icon: Users },
      { label: "Deliveries", href: ROUTES.VENDOR.DELIVERIES, icon: Truck },
      { label: "Meal Plans", href: ROUTES.VENDOR.MEAL_PLANS, icon: UtensilsCrossed },
      { label: "Invoices", href: ROUTES.VENDOR.INVOICES, icon: Receipt },
      { label: "Delivery History", href: ROUTES.VENDOR.DELIVERY_HISTORY, icon: History },
      { label: "Analytics", href: ROUTES.VENDOR.ANALYTICS, icon: BarChart3 },
    ],
  },
];

const ALL_ITEMS = SECTIONS.flatMap((section) => section.items);

export function AdminSidebar() {
  const pathname = usePathname();
  const logout = useLogout();
  const activeHref = getActiveNavHref(pathname, ALL_ITEMS);

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface-container-lowest md:flex print:hidden">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-5">
        <ShieldCheck className="size-5 shrink-0 text-primary" />
        <div className="flex flex-col leading-none">
          <span className="headline-sm text-primary">Daily Bites</span>
          <span className="label-sm text-muted-foreground">Admin Console</span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-5 overflow-y-auto p-3">
        {SECTIONS.map((section) => (
          <div key={section.label} className="flex flex-col gap-1">
            <p className="label-sm px-3 pb-1 text-muted-foreground uppercase">
              {section.label}
            </p>
            {section.items.map((item) => {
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
          </div>
        ))}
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
