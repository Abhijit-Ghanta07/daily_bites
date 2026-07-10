import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  LayoutDashboard,
  Receipt,
  Settings,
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
];

export const ALL_NAV_ITEMS: NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  { label: "Invoices", href: ROUTES.INVOICES, icon: Receipt },
  { label: "Analytics", href: ROUTES.ANALYTICS, icon: BarChart3 },
  { label: "Profile", href: ROUTES.PROFILE, icon: UserRound },
  { label: "Settings", href: ROUTES.SETTINGS, icon: Settings },
];
