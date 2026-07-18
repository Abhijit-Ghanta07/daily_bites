"use client";

import { Button } from "@/components/ui/button";
import { CustomerActivityCard } from "./_components/CustomerActivityCard";
import { MealPlanPopularityCard } from "./_components/MealPlanPopularityCard";
import { RevenueStatCard } from "./_components/RevenueStatCard";
import { useAnalyticsFilters } from "./_hooks/useAnalyticsFilters";

export default function AnalyticsPage() {
  const {
    loading,
    error,
    refetch,
    revenue,
    revenueDelta,
    revenueTrend,
    revenueMonths,
    mealTypeCounts,
    customerActivity,
  } = useAnalyticsFilters();

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Analytics</h1>
        <p className="body-md text-on-surface-variant">
          Revenue, plan popularity, and customer activity
        </p>
      </div>

      {error ? (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
          <p className="body-sm text-on-surface-variant">
            Couldn&apos;t load analytics data.
          </p>
          <Button size="sm" variant="outline" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      ) : loading ? (
        <p className="body-md text-on-surface-variant">Loading analytics…</p>
      ) : (
        <>
          <RevenueStatCard
            revenue={revenue}
            delta={revenueDelta}
            trend={revenueTrend}
            trendMonths={revenueMonths}
          />
          <MealPlanPopularityCard counts={mealTypeCounts} />
          <CustomerActivityCard {...customerActivity} />
        </>
      )}
    </div>
  );
}
