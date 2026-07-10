import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  History,
  LayoutDashboard,
  Receipt,
  Truck,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "Customers", href: ROUTES.CUSTOMERS, icon: Users },
  { label: "Deliveries", href: ROUTES.DELIVERIES, icon: Truck },
  { label: "Meal Plans", href: ROUTES.MEAL_PLANS, icon: UtensilsCrossed },
  { label: "Invoices", href: ROUTES.INVOICES, icon: Receipt },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  { label: "Delivery History", href: ROUTES.DELIVERY_HISTORY, icon: History },
  { label: "Analytics", href: ROUTES.ANALYTICS, icon: BarChart3 },
  { label: "Profile", href: ROUTES.PROFILE, icon: UserRound },
];

/**
 * Only the most specific matching href is "active". Without this, a nested
 * route like /deliveries/history would match both "Deliveries" (a prefix)
 * and "Delivery History" (the exact route) at the same time.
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
