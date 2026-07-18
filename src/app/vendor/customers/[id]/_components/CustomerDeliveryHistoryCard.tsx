"use client";

import { ChevronDown } from "lucide-react";

import { MealTypeFilterDropdown } from "@/components/common/MealTypeFilterDropdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Delivery, DeliveryStatus } from "@/types/delivery";
import { formatDeliveryStatus, formatMealType } from "@/types/delivery";
import { useCustomerDeliveryHistory } from "../_hooks/useCustomerDeliveryHistory";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  SCHEDULED: "bg-muted text-on-surface-variant",
  PREPARING: "bg-primary-container/15 text-primary",
  OUT_FOR_DELIVERY: "bg-primary-container/15 text-primary",
  DELIVERED: "bg-success-container text-on-success-container",
  CANCELLED: "bg-error-container text-on-error-container",
  REJECTED: "bg-error-container text-on-error-container",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type CustomerDeliveryHistoryCardProps = {
  customerId: number;
};

export function CustomerDeliveryHistoryCard({ customerId }: CustomerDeliveryHistoryCardProps) {
  const {
    month,
    setMonth,
    monthOptions,
    mealTypeFilter,
    setMealTypeFilter,
    filteredDeliveries,
    loading,
    error,
  } = useCustomerDeliveryHistory(customerId);

  const monthLabel =
    monthOptions.find((option) => option.value === month)?.label ?? "All Months";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Delivery History</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger className="label-md flex flex-1 items-center justify-between gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
              {monthLabel}
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {monthOptions.map((option) => (
                <DropdownMenuItem key={option.value} onClick={() => setMonth(option.value)}>
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <MealTypeFilterDropdown value={mealTypeFilter} onChange={setMealTypeFilter} />
        </div>

        {loading ? (
          <p className="body-sm text-on-surface-variant">Loading delivery history…</p>
        ) : error ? (
          <p className="body-sm text-destructive">Failed to load delivery history.</p>
        ) : filteredDeliveries.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No deliveries match this filter.
          </p>
        ) : (
          <div className="flex max-h-80 flex-col gap-1 overflow-y-auto pr-1">
            {filteredDeliveries.map((delivery: Delivery) => (
              <div
                key={delivery.id}
                className="flex items-center justify-between gap-3 rounded-md px-2 py-2.5"
              >
                <div className="min-w-0">
                  <p className="body-sm text-on-surface">{formatMealType(delivery.mealType)}</p>
                  <p className="label-sm text-on-surface-variant">{formatDate(delivery.date)}</p>
                </div>
                <span
                  className={cn(
                    "label-sm shrink-0 rounded-full px-2.5 py-1",
                    STATUS_STYLES[delivery.status]
                  )}
                >
                  {formatDeliveryStatus(delivery.status)}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
