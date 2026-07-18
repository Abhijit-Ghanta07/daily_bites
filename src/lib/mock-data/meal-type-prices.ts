import type { MealType } from "@/types/delivery";

/**
 * Suggested default price per meal type. Used to prefill a price when a
 * vendor activates a meal for a customer's plan, or adds a one-off extra
 * meal — always editable/overridable afterwards.
 */
export const MEAL_TYPE_BASE_PRICES: Record<MealType, number> = {
  Breakfast: 40,
  Lunch: 70,
  Dinner: 70,
};
