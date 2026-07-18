"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";
import { useUpdateMealPlanMutation } from "../_query/edit-meal-plan-query";

export function useEditMealPlanForm(plan: MealPlan) {
  const router = useRouter();
  const updateMealPlanMutation = useUpdateMealPlanMutation();

  const [name, setName] = useState(plan.name);
  const [time, setTime] = useState(plan.time ?? "");
  const [note, setNote] = useState(plan.note ?? "");
  const [menuItems, setMenuItems] = useState<string[]>(plan.menuItems);
  const [basePrice, setBasePrice] = useState(plan.basePrice ?? 0);
  const [isActive, setIsActive] = useState(plan.isActive);

  async function saveChanges() {
    try {
      await updateMealPlanMutation.mutateAsync({
        id: plan.id,
        input: {
          name,
          time,
          note,
          menuItems,
          // Only core plans (mealType !== null) have real billing — basePrice
          // and isActive are meaningless for custom, informational-only plans.
          ...(plan.mealType !== null ? { basePrice, isActive } : {}),
        },
      });
      router.push(ROUTES.VENDOR.MEAL_PLAN_DETAILS(String(plan.id)));
    } catch {
      // error state is surfaced via updateMealPlanMutation.error below
    }
  }

  const error = updateMealPlanMutation.error
    ? updateMealPlanMutation.error instanceof ApiError
      ? updateMealPlanMutation.error.message
      : "Failed to update meal plan"
    : null;

  return {
    name,
    setName,
    time,
    setTime,
    note,
    setNote,
    menuItems,
    setMenuItems,
    basePrice,
    setBasePrice,
    isActive,
    setIsActive,
    isSubmitting: updateMealPlanMutation.isPending,
    error,
    saveChanges,
  };
}
