"use client";

import { useMemo } from "react";

import type { MealType } from "@/types/delivery";
import { useAnalyticsOverviewQuery } from "../_query/analytics-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

// `month` strings come from the backend as "YYYY-MM".
function formatTrendMonth(month: string) {
  const [year, monthIndex] = month.split("-").map(Number);
  if (!year || !monthIndex) return month;
  return new Date(year, monthIndex - 1, 1).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
}

// The backend's /analytics/overview endpoint has no period/date-range
// filtering — it just returns the current snapshot plus fixed monthly
// trends — so there's no "This Month" vs "Last Month" toggle to wire up.
// This hook fetches the overview once and reshapes it for every card.
export function useAnalyticsFilters() {
  const { data, isLoading: loading, error, refetch } = useAnalyticsOverviewQuery();

  const revenue = useMemo(
    () => (data ? data.revenueSplit.subscription + data.revenueSplit.extras : 0),
    [data]
  );

  const revenueTrendPoints = useMemo(
    () => (data?.monthlyRevenueTrend ?? []).map((point) => ({
      label: formatTrendMonth(point.month),
      value: point.total,
    })),
    [data]
  );

  // Trend is assumed chronological (oldest first), so delta compares the two
  // most recent months.
  const revenueDelta = useMemo(() => {
    const trend = data?.monthlyRevenueTrend ?? [];
    if (trend.length < 2) return null;
    const previous = trend[trend.length - 2].total;
    const latest = trend[trend.length - 1].total;
    if (previous === 0) return null;
    return ((latest - previous) / previous) * 100;
  }, [data]);

  const customerGrowthPoints = useMemo(
    () => (data?.customerGrowthTrend ?? []).map((point) => ({
      label: formatTrendMonth(point.month),
      value: point.newCustomers,
    })),
    [data]
  );

  const mealTypeCounts = useMemo(
    () =>
      MEAL_TYPES.map((type) => ({
        type,
        count: data?.mealBreakdown[type] ?? 0,
      })),
    [data]
  );

  const customerActivity = useMemo(() => {
    const active = data?.customers.active ?? 0;
    const inactive = data?.customers.paused ?? 0;
    return { active, inactive, total: active + inactive };
  }, [data]);

  // SCHEDULED/PREPARING/OUT_FOR_DELIVERY are all "still to happen" from an
  // operational point of view — bucketed together so the chart reads as
  // three outcomes (done well, in motion, went wrong) instead of six.
  const deliveryFulfillment = useMemo(() => {
    const breakdown = data?.deliveryStatusBreakdown ?? {};
    const delivered = breakdown.DELIVERED ?? 0;
    const inProgress = (breakdown.SCHEDULED ?? 0) + (breakdown.PREPARING ?? 0) + (breakdown.OUT_FOR_DELIVERY ?? 0);
    const failed = (breakdown.CANCELLED ?? 0) + (breakdown.REJECTED ?? 0);
    return { delivered, inProgress, failed };
  }, [data]);

  const invoiceSummary = useMemo(() => {
    const breakdown = data?.invoiceStatusBreakdown ?? {};
    const paid = breakdown.PAID ?? { count: 0, amount: 0 };
    const unpaid = breakdown.UNPAID ?? { count: 0, amount: 0 };
    const overdue = breakdown.OVERDUE ?? { count: 0, amount: 0 };
    const generated = breakdown.GENERATED ?? { count: 0, amount: 0 };
    return {
      paid,
      unpaid,
      overdue,
      generated,
      outstandingAmount: unpaid.amount + overdue.amount + generated.amount,
    };
  }, [data]);

  const revenueSplit = data?.revenueSplit ?? { subscription: 0, extras: 0 };
  const pricingMix = data?.subscriptionPricingMix ?? { perMeal: 0, monthly: 0 };
  const topCustomers = data?.topCustomers ?? [];
  const activeSubscriptions = pricingMix.perMeal + pricingMix.monthly;

  return {
    loading,
    error,
    refetch,
    revenue,
    revenueDelta,
    revenueTrendPoints,
    customerGrowthPoints,
    mealTypeCounts,
    customerActivity,
    deliveryFulfillment,
    invoiceSummary,
    revenueSplit,
    pricingMix,
    topCustomers,
    activeSubscriptions,
  };
}
