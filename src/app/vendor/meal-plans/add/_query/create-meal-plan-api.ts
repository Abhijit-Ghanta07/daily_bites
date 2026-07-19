import { authApi, unwrap } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";

type CreateMealPlanFormInput = {
  name: string;
  time: string;
  note: string;
  menuItems: string[];
  basePrice: number;
};

/**
 * The add form only ever creates custom (mealType === null) plans. The 3
 * core plans (BREAKFAST/LUNCH/DINNER) are auto-seeded by the backend and
 * always already exist — there is exactly one of each — so there is never a
 * valid mealType to offer here; attempting to create one would just 409.
 * Hence no `mealType` in the payload. basePrice is still accepted — a
 * custom plan has no subscription pathway of its own, but the price is
 * useful as a reference (e.g. for manually quoting or an extra-meal charge).
 */
export function createMealPlan(input: CreateMealPlanFormInput) {
  return unwrap<MealPlan>(
    authApi.post("/meal-plans", {
      name: input.name,
      time: input.time,
      note: input.note,
      menuItems: input.menuItems,
      basePrice: input.basePrice,
    })
  );
}
