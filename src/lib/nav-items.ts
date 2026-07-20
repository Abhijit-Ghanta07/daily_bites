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

// While the session is still hydrating (role null/undefined), the most
// restrictive list is shown; a mid-hydration click simply gets re-routed by
// the middleware once the real role is known.
export function getNavItems(role: Role | null | undefined): NavItem[] {
  return NAV_ITEMS[role ?? "STAFF"];
}

// The mobile bottom bar shows the first few items only.
export function getPrimaryNavItems(role: Role | null | undefined): NavItem[] {
  return getNavItems(role).slice(0, 5);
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
