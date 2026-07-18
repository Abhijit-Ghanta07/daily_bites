import type { MealType } from "@/types/delivery";

const MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

/**
 * A meal plan's `name` only doubles as a subscribable MealType when it
 * matches one of the fixed 3 (Breakfast/Lunch/Dinner) — custom plans a
 * vendor adds are menu/content only and have no subscriber or revenue data.
 */
export function asMealType(name: string): MealType | null {
  return (MEAL_TYPES as string[]).includes(name) ? (name as MealType) : null;
}
