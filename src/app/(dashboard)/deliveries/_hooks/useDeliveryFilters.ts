"use client";

import { useMemo, useState } from "react";

import { DELIVERIES, TODAY_DATE } from "@/lib/mock-data/deliveries";
import type { MealType } from "@/types/delivery";

export type MealTypeFilter = MealType | "All";

export const MEAL_TYPE_FILTERS: MealTypeFilter[] = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
];

export function useDeliveryFilters() {
  const [query, setQuery] = useState("");
  const [mealType, setMealType] = useState<MealTypeFilter>("All");

  const filteredDeliveries = useMemo(() => {
    return DELIVERIES.filter((delivery) => {
      const matchesToday = delivery.date === TODAY_DATE;
      const matchesQuery = delivery.customerName
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesMealType = mealType === "All" || delivery.mealType === mealType;
      return matchesToday && matchesQuery && matchesMealType;
    });
  }, [query, mealType]);

  return { query, setQuery, mealType, setMealType, filteredDeliveries };
}
