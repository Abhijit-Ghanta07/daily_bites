import { Receipt, Truck, UserPlus, UtensilsCrossed } from "lucide-react";

import { ROUTES } from "@/lib/routes";
import type {
  MealSummaryItem,
  PendingInvoicesSummary,
  QuickAction,
  UpcomingDelivery,
} from "@/types/dashboard";

export const MEAL_SUMMARY: MealSummaryItem[] = [
  { label: "Total Meals", value: 128 },
  { label: "Delivered", value: 96 },
  { label: "Pending", value: 24 },
  { label: "Cancelled", value: 8 },
];

export const QUICK_ACTIONS: QuickAction[] = [
  { label: "Add Customer", href: ROUTES.CUSTOMER_ADD, icon: UserPlus },
  {
    label: "Meal Plans",
    href: ROUTES.MEAL_PLANS,
    icon: UtensilsCrossed,
  },
  { label: "Deliveries", href: ROUTES.DELIVERIES, icon: Truck },
  { label: "Invoices", href: ROUTES.INVOICES, icon: Receipt },
];

export const PENDING_INVOICES: PendingInvoicesSummary = {
  amountLabel: "₹12,450",
  customerCount: 5,
};

export const UPCOMING_DELIVERIES: UpcomingDelivery[] = [
  {
    customer: "Ananya Rao",
    plan: "Lunch — Veg Thali",
    time: "12:30 PM",
    status: "Scheduled",
  },
  {
    customer: "Vikram Shah",
    plan: "Lunch — Non-Veg Combo",
    time: "1:00 PM",
    status: "Out for delivery",
  },
  {
    customer: "Meera Iyer",
    plan: "Lunch — Veg Thali",
    time: "1:15 PM",
    status: "Scheduled",
  },
];
