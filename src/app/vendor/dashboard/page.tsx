"use client";

import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { useRole } from "@/hooks/useRole";
import type {
  MealSummaryItem,
  PendingInvoicesSummary,
  UpcomingDelivery,
} from "@/types/dashboard";
import type { DeliveryStatus, MealType } from "@/types/delivery";

import { DashboardGreeting } from "./_components/DashboardGreeting";
import { LogisticsTipCard } from "./_components/LogisticsTipCard";
import { MealSummaryCard } from "./_components/MealSummaryCard";
import { PendingInvoicesCard } from "./_components/PendingInvoicesCard";
import { QuickActions } from "./_components/QuickActions";
import { UpcomingDeliveriesCard } from "./_components/UpcomingDeliveriesCard";
import { useDeliveryChecklistQuery, useUnpaidInvoicesQuery } from "./_query/dashboard-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];
const IN_PROGRESS_STATUSES: DeliveryStatus[] = [
  "SCHEDULED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
];

export default function DashboardPage() {
  const today = new Date().toISOString().slice(0, 10);
  const role = useRole();
  // Invoices are a vendor/admin concern; until the session hydrates, stay
  // restrictive rather than firing a fetch staff aren't authorized for.
  const canSeeInvoices = role === "ADMIN" || role === "VENDOR";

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

  const mealSummary: MealSummaryItem[] = useMemo(() => {
    const delivered = allDeliveries.filter(
      (delivery) => delivery.status === "DELIVERED"
    ).length;
    const pending = allDeliveries.filter((delivery) =>
      IN_PROGRESS_STATUSES.includes(delivery.status)
    ).length;
    const cancelled = allDeliveries.filter(
      (delivery) =>
        delivery.status === "CANCELLED" || delivery.status === "REJECTED"
    ).length;

    return [
      { label: "Total Meals", value: allDeliveries.length },
      { label: "Delivered", value: delivered },
      { label: "Pending", value: pending },
      { label: "Cancelled", value: cancelled },
    ];
  }, [allDeliveries]);

  const upcomingDeliveries: UpcomingDelivery[] = useMemo(
    () =>
      allDeliveries
        .filter((delivery) => IN_PROGRESS_STATUSES.includes(delivery.status))
        .map((delivery) => ({
          customer: delivery.customerName,
          mealType: delivery.mealType,
          status: delivery.status,
        })),
    [allDeliveries]
  );

  const pendingInvoicesSummary: PendingInvoicesSummary = useMemo(() => {
    const invoices = unpaidInvoices ?? [];
    const total = invoices.reduce(
      (sum, invoice) => sum + invoice.totalAmount,
      0
    );
    return {
      amountLabel: `₹${total.toLocaleString("en-IN")}`,
      customerCount: new Set(invoices.map((invoice) => invoice.customerId))
        .size,
    };
  }, [unpaidInvoices]);

  return (
    <div className="flex flex-col gap-5 p-4">
      <DashboardGreeting />

      {checklistError ? (
        <ErrorNotice
          message="Couldn't load today's meal summary."
          onRetry={refetchChecklist}
        />
      ) : (
        <MealSummaryCard items={mealSummary} loading={checklistLoading} />
      )}

      {canSeeInvoices &&
        (invoicesError ? (
          <ErrorNotice
            message="Couldn't load pending invoices."
            onRetry={refetchInvoices}
          />
        ) : (
          <PendingInvoicesCard
            summary={pendingInvoicesSummary}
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
