"use client";

import { AnalyticsPeriodFilter } from "./_components/AnalyticsPeriodFilter";
import { CustomerActivityCard } from "./_components/CustomerActivityCard";
import { MealPlanPopularityCard } from "./_components/MealPlanPopularityCard";
import { RevenueStatCard } from "./_components/RevenueStatCard";
import { useAnalyticsFilters } from "./_hooks/useAnalyticsFilters";

export default function AnalyticsPage() {
  const {
    period,
    setPeriod,
    revenue,
    revenueDelta,
    revenueTrend,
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

      <AnalyticsPeriodFilter value={period} onChange={setPeriod} />

      <RevenueStatCard
        revenue={revenue}
        delta={revenueDelta}
        trend={revenueTrend}
      />
      <MealPlanPopularityCard counts={mealTypeCounts} />
      <CustomerActivityCard {...customerActivity} />
    </div>
  );
}
