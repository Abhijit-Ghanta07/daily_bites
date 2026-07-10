"use client";

import { useMemo, useState } from "react";

import { REVENUE_TREND } from "@/lib/mock-data/analytics";
import { CUSTOMERS } from "@/lib/mock-data/customers";
import { INVOICES } from "@/lib/mock-data/invoices";
import type { InvoicePeriodTag } from "@/types/invoice";
import type { MealType } from "@/types/delivery";

export type AnalyticsPeriod = InvoicePeriodTag | "Custom";

export const ANALYTICS_PERIODS: AnalyticsPeriod[] = [
  "This Month",
  "Last Month",
  "Custom",
];

const MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

function revenueForPeriod(period: InvoicePeriodTag) {
  return INVOICES.filter((invoice) => invoice.periodTag === period).reduce(
    (sum, invoice) => sum + invoice.amount,
    0
  );
}

export function useAnalyticsFilters() {
  const [period, setPeriod] = useState<AnalyticsPeriod>("This Month");

  const revenue = useMemo(() => {
    if (period === "Custom") {
      return INVOICES.reduce((sum, invoice) => sum + invoice.amount, 0);
    }
    return revenueForPeriod(period);
  }, [period]);

  const revenueDelta = useMemo(() => {
    if (period === "Custom") return null;
    const otherPeriod: InvoicePeriodTag =
      period === "This Month" ? "Last Month" : "This Month";
    const otherTotal = revenueForPeriod(otherPeriod);
    if (otherTotal === 0) return null;
    return ((revenue - otherTotal) / otherTotal) * 100;
  }, [period, revenue]);

  const revenueTrend =
    period === "Last Month"
      ? REVENUE_TREND["Last Month"]
      : REVENUE_TREND["This Month"];

  const mealTypeCounts = useMemo(
    () =>
      MEAL_TYPES.map((type) => ({
        type,
        count: CUSTOMERS.filter(
          (customer) =>
            customer.mealTypes.find((meal) => meal.type === type)?.status ===
            "Active"
        ).length,
      })),
    []
  );

  const customerActivity = useMemo(() => {
    const active = CUSTOMERS.filter(
      (customer) => customer.status === "Active"
    ).length;
    return {
      active,
      inactive: CUSTOMERS.length - active,
      total: CUSTOMERS.length,
    };
  }, []);

  return {
    period,
    setPeriod,
    revenue,
    revenueDelta,
    revenueTrend,
    mealTypeCounts,
    customerActivity,
  };
}
