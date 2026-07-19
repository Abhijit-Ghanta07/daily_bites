"use client";

import { DeliveryHistoryFilters } from "./_components/DeliveryHistoryFilters";
import { DeliveryHistoryHeader } from "./_components/DeliveryHistoryHeader";
import { DeliveryHistoryList } from "./_components/DeliveryHistoryList";
import { useDeliveryHistoryFilters } from "./_hooks/useDeliveryHistoryFilters";

export default function DeliveryHistoryPage() {
  const {
    query,
    setQuery,
    date,
    setDate,
    month,
    setMonth,
    monthOptions,
    filteredDeliveries,
    loading,
    error,
  } = useDeliveryHistoryFilters();

  return (
    <div className="flex flex-col p-4">
      {/* Header and filters stay pinned to the top of the scroll area; only
          the list scrolls underneath. */}
      <div className="sticky top-0 z-10 flex flex-col gap-5 bg-background pb-5">
        <DeliveryHistoryHeader />
        <DeliveryHistoryFilters
          query={query}
          onQueryChange={setQuery}
          date={date}
          onDateChange={setDate}
          month={month}
          onMonthChange={setMonth}
          monthOptions={monthOptions}
        />
      </div>

      <div className="pb-4">
        {loading ? (
          <p className="body-sm text-on-surface-variant">
            Loading delivery history...
          </p>
        ) : error ? (
          <p className="body-sm text-destructive">
            Failed to load delivery history: {error.message}
          </p>
        ) : (
          <DeliveryHistoryList deliveries={filteredDeliveries} />
        )}
      </div>
    </div>
  );
}
