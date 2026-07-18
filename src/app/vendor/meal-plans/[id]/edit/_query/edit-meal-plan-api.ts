import { authApi, unwrap } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";

export type UpdateMealPlanInput = {
  name?: string;
  time?: string;
  note?: string;
  menuItems?: string[];
  basePrice?: number;
  isActive?: boolean;
};

// There is no GET /meal-plans/:id endpoint — the edit page fetches the full
// (small) list and finds the plan client-side.
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));

export const updateMealPlan = (id: number, input: UpdateMealPlanInput) =>
  unwrap<MealPlan>(authApi.patch(`/meal-plans/${id}`, input));
