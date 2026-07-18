import type { MealPlan } from "@/types/meal-plan";

/**
 * TODO: replace with a real API call once the meal-plans endpoint exists.
 */
export async function updateMealPlan(input: MealPlan) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
