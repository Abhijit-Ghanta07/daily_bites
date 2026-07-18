"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { CUSTOMERS } from "@/lib/mock-data/customers";
import { MEAL_TYPE_BASE_PRICES } from "@/lib/mock-data/meal-type-prices";
import { ROUTES } from "@/lib/routes";
import type { MealType } from "@/types/delivery";
import { addExtraMeal } from "../_query/addExtraMeal";

const MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

function isMealType(value: string | null): value is MealType {
  return MEAL_TYPES.includes(value as MealType);
}

export function useAddExtraMealForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCustomerId = searchParams.get("customerId");
  const initialMealType = searchParams.get("mealType");
  const startingMealType: MealType = isMealType(initialMealType)
    ? initialMealType
    : "Breakfast";

  const [customerId, setCustomerId] = useState(
    CUSTOMERS.find((customer) => customer.id === initialCustomerId)?.id ??
      CUSTOMERS[0].id
  );
  const [mealType, setMealType] = useState<MealType>(startingMealType);
  const [price, setPrice] = useState(MEAL_TYPE_BASE_PRICES[startingMealType]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const customer =
    CUSTOMERS.find((item) => item.id === customerId) ?? CUSTOMERS[0];

  function selectMealType(type: MealType) {
    setMealType(type);
    setPrice(MEAL_TYPE_BASE_PRICES[type]);
  }

  async function confirm() {
    setIsSubmitting(true);
    await addExtraMeal({
      customerId: customer.id,
      customerName: customer.name,
      mealType,
      price,
    });
    setIsSubmitting(false);
    router.push(ROUTES.DELIVERIES);
  }

  return {
    customer,
    setCustomerId,
    mealType,
    selectMealType,
    price,
    setPrice,
    isSubmitting,
    confirm,
  };
}
