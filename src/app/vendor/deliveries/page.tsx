"use client";

import { useMemo, useState } from "react";

import { MealTypeFilterDropdown } from "@/components/common/MealTypeFilterDropdown";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { filterDeliveriesByMealType, filterDeliveriesByStatus } from "@/lib/delivery-stats";
import { cn } from "@/lib/utils";
import { formatMealType } from "@/types/delivery";
import type { DeliveryStatus, DeliveryStatusFilter, MealTypeFilter } from "@/types/delivery";
import { DailyDeliveryHeader } from "./_components/DailyDeliveryHeader";
import { DeliveryBulkActionBar } from "./_components/DeliveryBulkActionBar";
import { DeliveryListItem } from "./_components/DeliveryListItem";
import { DeliverySearchInput } from "./_components/DeliverySearchInput";
import { DeliverySortControl } from "./_components/DeliverySortControl";
import { DeliveryStatusFilterDropdown } from "./_components/DeliveryStatusFilterDropdown";
import { DeliverySummaryStats } from "./_components/DeliverySummaryStats";
import { ExtraMealsSection } from "./_components/ExtraMealsSection";
import { useExtraMealsQuery } from "./_query/deliveries-query";
import { useDailyDeliveryChecklist } from "./_hooks/useDailyDeliveryChecklist";
import { useDeliveryListFilters } from "./_hooks/useDeliveryListFilters";
import { useDeliverySelection } from "./_hooks/useDeliverySelection";

export default function DeliveriesPage() {
  const { search, setSearch, sortDirection, setSortDirection, apiFilters } =
    useDeliveryListFilters();
  const { checklist, updateStatus, bulkUpdateStatus, mealTypes, loading, error, today } =
    useDailyDeliveryChecklist(apiFilters);
  const { data: extraMeals } = useExtraMealsQuery(today);
  const [mealTypeFilter, setMealTypeFilter] = useState<MealTypeFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<DeliveryStatusFilter>("ALL");
  const [bulkPending, setBulkPending] = useState(false);
  const [bulkError, setBulkError] = useState<string | null>(null);

  const allDeliveries = useMemo(
    () => mealTypes.flatMap((mealType) => checklist[mealType]),
    [checklist, mealTypes]
  );

  const visibleDeliveries = useMemo(() => {
    const filtered = filterDeliveriesByStatus(
      filterDeliveriesByMealType(allDeliveries, mealTypeFilter),
      statusFilter
    );
    // The backend only ever returns ascending order — DESC just reverses
    // the already-sorted list rather than needing its own backend param.
    return sortDirection === "DESC" ? [...filtered].reverse() : filtered;
  }, [allDeliveries, mealTypeFilter, statusFilter, sortDirection]);

  const {
    selectedIds,
    selectedCount,
    allSelected,
    toggle,
    toggleAll,
    clear,
    bulkActionGroups,
    cancellableIds,
  } = useDeliverySelection(visibleDeliveries);

  const guestMealCountByCustomer = useMemo(() => {
    const counts = new Map<number, number>();
    for (const meal of extraMeals ?? []) {
      counts.set(meal.customerId, (counts.get(meal.customerId) ?? 0) + 1);
    }
    return counts;
  }, [extraMeals]);

  const statsTitle =
    mealTypeFilter === "ALL" ? "Today's Summary" : `${formatMealType(mealTypeFilter)} Summary`;

  async function handleBulkApply(status: DeliveryStatus, ids: number[]) {
    setBulkPending(true);
    setBulkError(null);
    const message = await bulkUpdateStatus(ids, status);
    setBulkPending(false);
    if (message) setBulkError(message);
    else clear();
  }

  return (
    <div className="flex flex-col p-4">
      {/* Header, stats and search/sort/filter stay pinned to the top of the
          scroll area; only the list scrolls underneath. */}
      <div className="sticky top-0 z-10 flex flex-col gap-5 bg-background pb-5">
        <div className="flex items-start justify-between gap-3">
          <DailyDeliveryHeader />
          <MealTypeFilterDropdown value={mealTypeFilter} onChange={setMealTypeFilter} />
        </div>

        {error && (
          <p className="body-sm text-destructive">
            Failed to load deliveries: {error.message}
          </p>
        )}

        {!loading && !error && (
          <>
            <DeliverySummaryStats deliveries={visibleDeliveries} title={statsTitle} />

            <div className="flex flex-col gap-2">
              <DeliverySearchInput value={search} onChange={setSearch} />
              <div className="flex justify-end gap-2">
                <DeliveryStatusFilterDropdown value={statusFilter} onChange={setStatusFilter} />
                <DeliverySortControl value={sortDirection} onChange={setSortDirection} />
              </div>
            </div>
          </>
        )}
      </div>

      {loading && (
        <div className="flex flex-col gap-3 p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-2 rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
              <Skeleton className="h-3 w-24" />
              <div className="flex justify-end gap-2 pt-1">
                <Skeleton className="h-7 w-24 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && (
        <div className={cn("pb-4", selectedCount > 0 && "pb-24")}>
          <div className="flex flex-col gap-5">
            {visibleDeliveries.length > 0 && (
              <div className="flex flex-col gap-2">
                <label className="label-md flex w-fit items-center gap-2 text-on-surface-variant">
                  <Checkbox checked={allSelected} onCheckedChange={toggleAll} />
                  Select all
                </label>

                {bulkError && <p className="body-sm text-destructive">{bulkError}</p>}
              </div>
            )}

            <div className="flex flex-col gap-3">
              {visibleDeliveries.length === 0 ? (
                <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
                  {search || mealTypeFilter !== "ALL" || statusFilter !== "ALL"
                    ? "No deliveries match your filters."
                    : "No deliveries scheduled for today."}
                </p>
              ) : (
                visibleDeliveries.map((delivery) => (
                  <DeliveryListItem
                    key={delivery.id}
                    delivery={delivery}
                    onUpdateStatus={updateStatus}
                    selected={selectedIds.has(delivery.id)}
                    onToggleSelect={toggle}
                    guestMealCount={guestMealCountByCustomer.get(delivery.customerId) ?? 0}
                  />
                ))
              )}
            </div>

            <ExtraMealsSection date={today} />
          </div>
        </div>
      )}

      {selectedCount > 0 && (
        <DeliveryBulkActionBar
          selectedCount={selectedCount}
          groups={bulkActionGroups}
          cancellableIds={cancellableIds}
          onApply={handleBulkApply}
          onClear={clear}
          isPending={bulkPending}
        />
      )}
    </div>
  );
}
