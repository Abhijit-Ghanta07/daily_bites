"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { MealTypeFilterDropdown } from "@/components/common/MealTypeFilterDropdown";
import { useRole } from "@/hooks/useRole";
import { filterDeliveriesByMealType, IN_PROGRESS_DELIVERY_STATUSES } from "@/lib/delivery-stats";
import type { UpcomingDelivery } from "@/types/dashboard";
import type { MealType, MealTypeFilter } from "@/types/delivery";

import { DashboardGreeting } from "./_components/DashboardGreeting";
import { LogisticsTipCard } from "./_components/LogisticsTipCard";
import { MealSummaryCard } from "./_components/MealSummaryCard";
import { PendingInvoicesCard } from "./_components/PendingInvoicesCard";
import { QuickActions } from "./_components/QuickActions";
import { UpcomingDeliveriesCard } from "./_components/UpcomingDeliveriesCard";
import { useDeliveryChecklistQuery, useUnpaidInvoicesQuery } from "./_query/dashboard-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

export default function DashboardPage() {
  const today = new Date().toISOString().slice(0, 10);
  const role = useRole();
  // Invoices are a vendor/admin concern; until the session hydrates, stay
  // restrictive rather than firing a fetch staff aren't authorized for.
  const canSeeInvoices = role === "ADMIN" || role === "VENDOR";

  // One filter for the whole page — both "Meals Today" and "Upcoming
  // Deliveries" scope to whatever meal type is picked here.
  const [mealTypeFilter, setMealTypeFilter] = useState<MealTypeFilter>("ALL");

  const {
    data: checklist,
    isLoading: checklistLoading,
    error: checklistError,
    refetch: refetchChecklist,
  } = useDeliveryChecklistQuery(today);

  const {
    data: unpaidInvoices,
    isLoading: invoicesLoading,
    error: invoicesError,
    refetch: refetchInvoices,
  } = useUnpaidInvoicesQuery(canSeeInvoices);

  // Flatten the per-meal-type checklist into a single list of today's
  // deliveries. Defensive `?? []` because the backend only includes meal
  // type keys that actually have logs for the day.
  const allDeliveries = useMemo(
    () =>
      checklist ? MEAL_TYPES.flatMap((mealType) => checklist[mealType] ?? []) : [],
    [checklist]
  );

  const filteredDeliveries = useMemo(
    () => filterDeliveriesByMealType(allDeliveries, mealTypeFilter),
    [allDeliveries, mealTypeFilter]
  );

  const upcomingDeliveries: UpcomingDelivery[] = useMemo(
    () =>
      filteredDeliveries
        .filter((delivery) => IN_PROGRESS_DELIVERY_STATUSES.includes(delivery.status))
        .map((delivery) => ({
          customerId: delivery.customerId,
          customer: delivery.customerName,
          mealType: delivery.mealType,
          status: delivery.status,
        })),
    [filteredDeliveries]
  );

  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-start justify-between gap-3">
        <DashboardGreeting />
        <MealTypeFilterDropdown value={mealTypeFilter} onChange={setMealTypeFilter} />
      </div>

      {checklistError ? (
        <ErrorNotice
          message="Couldn't load today's meal summary."
          onRetry={refetchChecklist}
        />
      ) : (
        <MealSummaryCard deliveries={filteredDeliveries} loading={checklistLoading} />
      )}

      {canSeeInvoices &&
        (invoicesError ? (
          <ErrorNotice
            message="Couldn't load pending invoices."
            onRetry={refetchInvoices}
          />
        ) : (
          <PendingInvoicesCard
            invoices={unpaidInvoices ?? []}
            loading={invoicesLoading}
          />
        ))}

      <QuickActions />
      <LogisticsTipCard />

      {checklistError ? (
        <ErrorNotice
          message="Couldn't load upcoming deliveries."
          onRetry={refetchChecklist}
        />
      ) : (
        <UpcomingDeliveriesCard
          deliveries={upcomingDeliveries}
          loading={checklistLoading}
        />
      )}
    </div>
  );
}

function ErrorNotice({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
      <p className="body-sm text-on-surface-variant">{message}</p>
      <Button size="sm" variant="outline" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
