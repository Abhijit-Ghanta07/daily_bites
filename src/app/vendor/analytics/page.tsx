"use client";

import { Button } from "@/components/ui/button";
import { AnalyticsStatCard } from "./_components/AnalyticsStatCard";
import { CustomerActivityCard } from "./_components/CustomerActivityCard";
import { CustomerGrowthCard } from "./_components/CustomerGrowthCard";
import { DeliveryFulfillmentCard } from "./_components/DeliveryFulfillmentCard";
import { MealPlanPopularityCard } from "./_components/MealPlanPopularityCard";
import { RevenueSplitCard } from "./_components/RevenueSplitCard";
import { RevenueTrendCard } from "./_components/RevenueTrendCard";
import { SubscriptionPricingMixCard } from "./_components/SubscriptionPricingMixCard";
import { TopCustomersCard } from "./_components/TopCustomersCard";
import { useAnalyticsFilters } from "./_hooks/useAnalyticsFilters";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function AnalyticsPage() {
  const {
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
  } = useAnalyticsFilters();

  return (
    <div className="flex flex-col gap-5 p-4">
      <h1 className="headline-lg-mobile text-on-surface">Analytics</h1>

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
          <div className="grid grid-cols-2 gap-3">
            <AnalyticsStatCard label="Total Revenue" value={formatCurrency(revenue)} delta={revenueDelta} />
            <AnalyticsStatCard
              label="Outstanding"
              value={formatCurrency(invoiceSummary.outstandingAmount)}
              flag={
                invoiceSummary.overdue.amount > 0
                  ? { text: `${formatCurrency(invoiceSummary.overdue.amount)} overdue`, tone: "critical" }
                  : null
              }
            />
            <AnalyticsStatCard label="Active Customers" value={String(customerActivity.active)} />
            <AnalyticsStatCard label="Active Subscriptions" value={String(activeSubscriptions)} />
          </div>

          <RevenueTrendCard points={revenueTrendPoints} />
          <CustomerGrowthCard points={customerGrowthPoints} />

          <MealPlanPopularityCard counts={mealTypeCounts} />
          <CustomerActivityCard {...customerActivity} />

          <DeliveryFulfillmentCard
            delivered={deliveryFulfillment.delivered}
            inProgress={deliveryFulfillment.inProgress}
            failed={deliveryFulfillment.failed}
          />
          <RevenueSplitCard subscription={revenueSplit.subscription} extras={revenueSplit.extras} />
          <SubscriptionPricingMixCard perMeal={pricingMix.perMeal} monthly={pricingMix.monthly} />

          <TopCustomersCard customers={topCustomers} />
        </>
      )}
    </div>
  );
}
