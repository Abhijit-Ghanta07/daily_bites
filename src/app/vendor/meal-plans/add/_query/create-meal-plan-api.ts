import { authApi, unwrap } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";

type CreateMealPlanFormInput = {
  name: string;
  time: string;
  note: string;
  menuItems: string[];
};

/**
 * The add form only ever creates custom (non-billable, mealType === null)
 * plans. The 3 core plans (BREAKFAST/LUNCH/DINNER) are auto-seeded by the
 * backend and always already exist — there is exactly one of each — so
 * there is never a valid mealType to offer here; attempting to create one
 * would just 409. Hence no `mealType` in the payload.
 */
export function createMealPlan(input: CreateMealPlanFormInput) {
  return unwrap<MealPlan>(
    authApi.post("/meal-plans", {
      name: input.name,
      time: input.time,
      note: input.note,
      menuItems: input.menuItems,
    })
  );
}
