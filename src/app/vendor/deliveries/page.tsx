"use client";

import { DailyDeliveryHeader } from "./_components/DailyDeliveryHeader";
import { ExtraMealsSection } from "./_components/ExtraMealsSection";
import { MealTypeChecklist } from "./_components/MealTypeChecklist";
import { useDailyDeliveryChecklist } from "./_hooks/useDailyDeliveryChecklist";

export default function DeliveriesPage() {
  const { checklist, updateStatus, mealTypes, loading, error, today } =
    useDailyDeliveryChecklist();

  return (
    <div className="flex flex-col gap-5 p-4">
      <DailyDeliveryHeader />

      {loading && (
        <p className="body-sm text-on-surface-variant">Loading deliveries...</p>
      )}

      {error && (
        <p className="body-sm text-destructive">
          Failed to load deliveries: {error.message}
        </p>
      )}

      {!loading &&
        !error &&
        mealTypes.map((mealType) => (
          <MealTypeChecklist
            key={mealType}
            mealType={mealType}
            rows={checklist[mealType]}
            onUpdateStatus={updateStatus}
          />
        ))}

      <ExtraMealsSection date={today} />
    </div>
  );
}
