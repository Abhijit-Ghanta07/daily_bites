import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  History,
  LayoutDashboard,
  Receipt,
  Settings,
  ShieldCheck,
  Truck,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";
import type { Role } from "@/types/auth";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

/**
 * Role-based sidebar map, mirroring lib/routes.ts: one explicit item list
 * per role, each pointing into that role's route tree. This is the visible
 * face of the middleware's canAccessPath policy — keep the two in sync.
 */
export const NAV_ITEMS: Record<Role, NavItem[]> = {
  ADMIN: [
    { label: "Dashboard", href: ROUTES.VENDOR.DASHBOARD, icon: LayoutDashboard },
    { label: "Customers", href: ROUTES.VENDOR.CUSTOMERS, icon: Users },
    { label: "Deliveries", href: ROUTES.VENDOR.DELIVERIES, icon: Truck },
    { label: "Meal Plans", href: ROUTES.VENDOR.MEAL_PLANS, icon: UtensilsCrossed },
    { label: "Invoices", href: ROUTES.VENDOR.INVOICES, icon: Receipt },
    { label: "Delivery History", href: ROUTES.VENDOR.DELIVERY_HISTORY, icon: History },
    { label: "Analytics", href: ROUTES.VENDOR.ANALYTICS, icon: BarChart3 },
    { label: "Vendors & Staff", href: ROUTES.ADMIN.USERS, icon: ShieldCheck },
    { label: "Profile", href: ROUTES.VENDOR.PROFILE, icon: UserRound },
    { label: "Settings", href: ROUTES.VENDOR.SETTINGS, icon: Settings },
  ],

  VENDOR: [
    { label: "Dashboard", href: ROUTES.VENDOR.DASHBOARD, icon: LayoutDashboard },
    { label: "Customers", href: ROUTES.VENDOR.CUSTOMERS, icon: Users },
    { label: "Deliveries", href: ROUTES.VENDOR.DELIVERIES, icon: Truck },
    { label: "Meal Plans", href: ROUTES.VENDOR.MEAL_PLANS, icon: UtensilsCrossed },
    { label: "Invoices", href: ROUTES.VENDOR.INVOICES, icon: Receipt },
    { label: "Delivery History", href: ROUTES.VENDOR.DELIVERY_HISTORY, icon: History },
    { label: "Analytics", href: ROUTES.VENDOR.ANALYTICS, icon: BarChart3 },
    { label: "Profile", href: ROUTES.VENDOR.PROFILE, icon: UserRound },
    { label: "Settings", href: ROUTES.VENDOR.SETTINGS, icon: Settings },
  ],

  STAFF: [
    { label: "Dashboard", href: ROUTES.STAFF.DASHBOARD, icon: LayoutDashboard },
    { label: "Customers", href: ROUTES.STAFF.CUSTOMERS, icon: Users },
    { label: "Deliveries", href: ROUTES.STAFF.DELIVERIES, icon: Truck },
    { label: "Delivery History", href: ROUTES.STAFF.DELIVERY_HISTORY, icon: History },
    { label: "Profile", href: ROUTES.STAFF.PROFILE, icon: UserRound },
  ],
};

// A defensive fallback for callers that don't check for a hydrating session
// themselves — the nav-rendering components (BottomNav/Sidebar/NavSheet)
// instead render a skeleton while role is null/undefined, since different
// roles' lists put different labels at the same index (e.g. vendor's 4th
// item is "Meal Plans", staff's is "Delivery History") and silently
// substituting one role's list for another would flash the wrong label.
export function getNavItems(role: Role | null | undefined): NavItem[] {
  return NAV_ITEMS[role ?? "STAFF"];
}

// The mobile bottom bar shows the first few items only. Every role's list
// has at least this many items, so this count is also the bottom bar's
// fixed column count — safe to use for a same-shape loading skeleton.
export const PRIMARY_NAV_ITEM_COUNT = 5;

export function getPrimaryNavItems(role: Role | null | undefined): NavItem[] {
  return getNavItems(role).slice(0, PRIMARY_NAV_ITEM_COUNT);
}

/**
 * Only the most specific matching href is "active". Without this, a nested
 * route like /vendor/deliveries/history would match both "Deliveries" (a
 * prefix) and "Delivery History" (the exact route) at the same time.
 */
export function getActiveNavHref(pathname: string, items: NavItem[]) {
  let bestMatch: string | null = null;

  for (const item of items) {
    const matches =
      pathname === item.href || pathname.startsWith(`${item.href}/`);
    if (matches && (!bestMatch || item.href.length > bestMatch.length)) {
      bestMatch = item.href;
    }
  }

  return bestMatch;
}
