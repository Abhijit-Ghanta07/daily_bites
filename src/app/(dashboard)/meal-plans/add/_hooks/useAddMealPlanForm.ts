"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { createMealPlan } from "../_query/createMealPlan";

export function useAddMealPlanForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [time, setTime] = useState("12:00");
  const [note, setNote] = useState("");
  const [menuItems, setMenuItems] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    if (!name.trim()) return;
    setIsSubmitting(true);
    await createMealPlan({ name, time, note, menuItems });
    setIsSubmitting(false);
    router.push(ROUTES.MEAL_PLANS);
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
    submit,
  };
}
