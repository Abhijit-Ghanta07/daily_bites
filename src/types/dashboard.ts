import type { LucideIcon } from "lucide-react";

import type { DeliveryStatus, MealType } from "@/types/delivery";

export type MealSummaryItem = {
  label: string;
  value: number;
};

export type QuickAction = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type UpcomingDelivery = {
  customer: string;
  mealType: MealType;
  status: DeliveryStatus;
};

export type PendingInvoicesSummary = {
  amountLabel: string;
  customerCount: number;
};
