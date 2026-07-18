"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import type { MealPlan } from "@/types/meal-plan";
import { updateMealPlan } from "../_query/updateMealPlan";

export function useEditMealPlanForm(plan: MealPlan) {
  const router = useRouter();
  const [name, setName] = useState(plan.name);
  const [time, setTime] = useState(plan.time);
  const [note, setNote] = useState(plan.note);
  const [menuItems, setMenuItems] = useState<string[]>(plan.menuItems);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function saveChanges() {
    setIsSubmitting(true);
    await updateMealPlan({ id: plan.id, name, time, note, menuItems });
    setIsSubmitting(false);
    router.push(ROUTES.MEAL_PLAN_DETAILS(plan.id));
  }

  return {
    name,
    setName,
    time,
    setTime,
    note,
    setNote,
    menuItems,
    setMenuItems,
    isSubmitting,
    saveChanges,
  };
}
