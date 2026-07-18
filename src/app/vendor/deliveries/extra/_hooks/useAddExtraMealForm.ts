"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { MealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import {
  useCreateExtraMealMutation,
  useCustomersQuery,
  useMealPlansQuery,
} from "../_query/extra-meal-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

function isMealType(value: string | null): value is MealType {
  return MEAL_TYPES.includes(value as MealType);
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

// Suggests a default price from the meal plan matching this meal type, so
// the vendor isn't stuck typing in a price from scratch for the common case.
function findBasePrice(mealPlans: MealPlan[] | undefined, mealType: MealType) {
  const match = mealPlans?.find(
    (plan) => plan.mealType === mealType && plan.basePrice != null
  );
  return match?.basePrice ?? 0;
}

export function useAddExtraMealForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const requestedCustomerId = Number(searchParams.get("customerId"));
  const initialMealType = searchParams.get("mealType");
  const startingMealType: MealType = isMealType(initialMealType)
    ? initialMealType
    : "BREAKFAST";

  const { data: customers } = useCustomersQuery();
  const { data: mealPlans } = useMealPlansQuery();
  const createExtraMealMutation = useCreateExtraMealMutation();

  const [customerId, setCustomerId] = useState<number | null>(
    Number.isFinite(requestedCustomerId) && requestedCustomerId > 0
      ? requestedCustomerId
      : null
  );
  const [mealType, setMealType] = useState<MealType>(startingMealType);
  const [price, setPrice] = useState(0);
  const hasAppliedSuggestedPrice = useRef(false);

  // Falls back to the first customer once the list loads, if nothing (or an
  // unknown id) came in via the URL — derived rather than copied into state,
  // so there's nothing to keep synchronized via an effect.
  const effectiveCustomerId = customerId ?? customers?.[0]?.id ?? null;

  // Seed the price with the matching meal plan's base price the first time
  // plans load, without clobbering anything the vendor has already typed.
  useEffect(() => {
    if (hasAppliedSuggestedPrice.current || !mealPlans) return;
    hasAppliedSuggestedPrice.current = true;
    setPrice(findBasePrice(mealPlans, mealType));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mealPlans]);

  const customer = customers?.find((item) => item.id === effectiveCustomerId);

  function selectMealType(type: MealType) {
    setMealType(type);
    setPrice(findBasePrice(mealPlans, type));
  }

  async function confirm() {
    if (!customer) return;

    try {
      await createExtraMealMutation.mutateAsync({
        customerId: customer.id,
        mealType,
        date: getTodayDate(),
        price,
      });
      router.push(ROUTES.VENDOR.DELIVERIES);
    } catch {
      // error state is surfaced via createExtraMealMutation.error below
    }
  }

  const submitError = createExtraMealMutation.error
    ? createExtraMealMutation.error instanceof ApiError
      ? createExtraMealMutation.error.message
      : "Failed to add extra meal."
    : null;

  return {
    customer,
    customers: customers ?? [],
    setCustomerId,
    mealType,
    selectMealType,
    price,
    setPrice,
    isSubmitting: createExtraMealMutation.isPending,
    submitError,
    confirm,
  };
}
