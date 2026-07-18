type CreateMealPlanInput = {
  name: string;
  time: string;
  note: string;
  menuItems: string[];
};

/**
 * TODO: replace with a real API call once the meal-plans endpoint exists.
 */
export async function createMealPlan(input: CreateMealPlanInput) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
