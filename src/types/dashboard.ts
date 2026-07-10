import type { LucideIcon } from "lucide-react";

export type MealSummaryItem = {
  label: string;
  value: number;
};

export type QuickAction = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type DeliveryStatus = "Scheduled" | "Out for delivery";

export type UpcomingDelivery = {
  customer: string;
  plan: string;
  time: string;
  status: DeliveryStatus;
};

export type PendingInvoicesSummary = {
  amountLabel: string;
  customerCount: number;
};
