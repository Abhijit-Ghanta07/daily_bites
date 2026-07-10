"use client";

import { DeliveryFilters } from "./_components/DeliveryFilters";
import { DeliveryHeader } from "./_components/DeliveryHeader";
import { DeliveryList } from "./_components/DeliveryList";
import { DeliverySummary } from "./_components/DeliverySummary";
import { useDeliveryFilters } from "./_hooks/useDeliveryFilters";

export default function DeliveriesPage() {
  const { query, setQuery, mealType, setMealType, filteredDeliveries } =
    useDeliveryFilters();

  return (
    <div className="flex flex-col gap-5 p-4">
      <DeliveryHeader />
      <DeliverySummary />
      <DeliveryFilters
        query={query}
        onQueryChange={setQuery}
        mealType={mealType}
        onMealTypeChange={setMealType}
      />
      <DeliveryList deliveries={filteredDeliveries} />
    </div>
  );
}
