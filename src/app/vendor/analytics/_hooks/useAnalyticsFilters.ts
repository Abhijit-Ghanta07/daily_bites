"use client";

import { useMemo } from "react";

import type { MealType } from "@/types/delivery";
import { useAnalyticsOverviewQuery } from "../_query/analytics-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

// The backend's /analytics/overview endpoint has no period/date-range
// filtering — it just returns the current snapshot plus a fixed monthly
// trend — so there's no "This Month" vs "Last Month" toggle to wire up
// anymore. This hook fetches the overview once and reshapes it for the
// existing cards.
export function useAnalyticsFilters() {
  const { data, isLoading: loading, error, refetch } = useAnalyticsOverviewQuery();

  const revenue = useMemo(
    () => (data ? data.revenueSplit.subscription + data.revenueSplit.extras : 0),
    [data]
  );

  const revenueTrend = useMemo(
    () => (data?.monthlyRevenueTrend ?? []).map((point) => point.total),
    [data]
  );

  const revenueMonths = useMemo(
    () => (data?.monthlyRevenueTrend ?? []).map((point) => point.month),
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

  return {
    loading,
    error,
    refetch,
    revenue,
    revenueDelta,
    revenueTrend,
    revenueMonths,
    mealTypeCounts,
    customerActivity,
  };
}
