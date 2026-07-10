"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import type { MealType } from "@/types/delivery";
import { addExtraDelivery } from "../_query/addExtraDelivery";

const MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

function isMealType(value: string | undefined): value is MealType {
  return MEAL_TYPES.includes(value as MealType);
}

export function useAddExtraDelivery(
  customerId: string,
  initialMealType?: string
) {
  const router = useRouter();
  const [mealType, setMealType] = useState<MealType>(
    isMealType(initialMealType) ? initialMealType : "Lunch"
  );
  const [date, setDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function confirm() {
    if (!date) return;
    setIsSubmitting(true);
    await addExtraDelivery({ customerId, mealType, date });
    setIsSubmitting(false);
    router.push(ROUTES.CUSTOMER_EDIT(customerId));
  }

  return {
    mealType,
    setMealType,
    date,
    setDate,
    isSubmitting,
    confirm,
    mealTypes: MEAL_TYPES,
  };
}
