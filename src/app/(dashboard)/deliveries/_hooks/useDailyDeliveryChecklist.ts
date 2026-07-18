"use client";

import { useMemo, useState } from "react";

import { DELIVERIES, TODAY_DATE } from "@/lib/mock-data/deliveries";
import { EXTRA_MEALS } from "@/lib/mock-data/extra-meals";
import type { DeliveryStatus, MealType } from "@/types/delivery";

const MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

export type ChecklistRow = {
  deliveryId: string;
  customerId: string;
  customerName: string;
  status: DeliveryStatus;
};

type Checklist = Record<MealType, ChecklistRow[]>;

export function useDailyDeliveryChecklist() {
  const initialChecklist = useMemo<Checklist>(() => {
    const checklist: Checklist = { Breakfast: [], Lunch: [], Dinner: [] };

    for (const mealType of MEAL_TYPES) {
      checklist[mealType] = DELIVERIES.filter(
        (delivery) =>
          delivery.date === TODAY_DATE && delivery.mealType === mealType
      ).map((delivery) => ({
        deliveryId: delivery.id,
        customerId: delivery.customerId,
        customerName: delivery.customerName,
        status: delivery.status,
      }));
    }

    return checklist;
  }, []);

  const [checklist, setChecklist] = useState(initialChecklist);

  function updateStatus(
    mealType: MealType,
    deliveryId: string,
    status: DeliveryStatus
  ) {
    setChecklist((prev) => ({
      ...prev,
      [mealType]: prev[mealType].map((row) =>
        row.deliveryId === deliveryId ? { ...row, status } : row
      ),
    }));
  }

  const extraMeals = useMemo(
    () => EXTRA_MEALS.filter((meal) => meal.date === TODAY_DATE),
    []
  );

  return { checklist, updateStatus, extraMeals, mealTypes: MEAL_TYPES };
}
