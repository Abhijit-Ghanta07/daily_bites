"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import { useCreateMealPlanMutation } from "../_query/create-meal-plan-query";

export function useAddMealPlanForm() {
  const router = useRouter();
  const createMealPlanMutation = useCreateMealPlanMutation();

  const [name, setName] = useState("");
  const [time, setTime] = useState("12:00");
  const [note, setNote] = useState("");
  const [menuItems, setMenuItems] = useState<string[]>([]);
  const [basePrice, setBasePrice] = useState(0);

  async function submit() {
    if (!name.trim()) return;

    try {
      await createMealPlanMutation.mutateAsync({ name, time, note, menuItems, basePrice });
      router.push(ROUTES.VENDOR.MEAL_PLANS);
    } catch {
      // error state is surfaced via createMealPlanMutation.error below
    }
  }

  const error = createMealPlanMutation.error
    ? createMealPlanMutation.error instanceof ApiError
      ? createMealPlanMutation.error.message
      : "Failed to create meal plan"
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
    isSubmitting: createMealPlanMutation.isPending,
    error,
    submit,
  };
}
