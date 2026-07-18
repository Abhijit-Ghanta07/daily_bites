"use client";

import { DailyDeliveryHeader } from "./_components/DailyDeliveryHeader";
import { ExtraMealsSection } from "./_components/ExtraMealsSection";
import { MealTypeChecklist } from "./_components/MealTypeChecklist";
import { useDailyDeliveryChecklist } from "./_hooks/useDailyDeliveryChecklist";

export default function DeliveriesPage() {
  const { checklist, updateStatus, extraMeals, mealTypes } =
    useDailyDeliveryChecklist();

  return (
    <div className="flex flex-col gap-5 p-4">
      <DailyDeliveryHeader />

      {mealTypes.map((mealType) => (
        <MealTypeChecklist
          key={mealType}
          mealType={mealType}
          rows={checklist[mealType]}
          onUpdateStatus={(deliveryId, status) =>
            updateStatus(mealType, deliveryId, status)
          }
        />
      ))}

      <ExtraMealsSection extraMeals={extraMeals} />
    </div>
  );
}
