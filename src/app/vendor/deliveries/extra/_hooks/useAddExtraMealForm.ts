"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ROUTES } from "@/lib/routes";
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

  const { data: customers, isLoading: customersLoading } = useCustomersQuery();
  const { data: mealPlans } = useMealPlansQuery();
  const createExtraMealMutation = useCreateExtraMealMutation();

  const [customerId, setCustomerId] = useState<number | null>(
    Number.isFinite(requestedCustomerId) && requestedCustomerId > 0
      ? requestedCustomerId
      : null
  );
  const [mealType, setMealType] = useState<MealType>(startingMealType);
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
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

  // ExtraMeal has no quantity column — each unit is its own row, matching
  // the existing invoicing convention where a row always represents one
  // meal. A quantity > 1 just fires that many creates.
  async function confirm() {
    if (!customer || quantity < 1) return;

    setIsSubmitting(true);
    setSubmitError(null);
    const date = getTodayDate();
    const results = await Promise.allSettled(
      Array.from({ length: quantity }, () =>
        createExtraMealMutation.mutateAsync({
          customerId: customer.id,
          mealType,
          date,
          price,
          notes: notes.trim() || undefined,
        })
      )
    );
    setIsSubmitting(false);

    const failedCount = results.filter((result) => result.status === "rejected").length;
    if (failedCount > 0) {
      setSubmitError(`Failed to add ${failedCount} of ${quantity} extra meal(s).`);
      return;
    }
    router.push(ROUTES.VENDOR.DELIVERIES);
  }

  return {
    customers: customers ?? [],
    customersLoading,
    customerId: (effectiveCustomerId ?? "") as number | "",
    setCustomerId,
    mealType,
    selectMealType,
    quantity,
    setQuantity,
    price,
    setPrice,
    notes,
    setNotes,
    total: quantity * price,
    isSubmitting,
    submitError,
    confirm,
  };
}
