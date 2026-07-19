import type { MealType } from "@/types/delivery";

export type MealPlan = {
  id: number;
  mealType: MealType | null;
  name: string;
  time: string | null;
  note: string | null;
  menuItems: string[];
  basePrice: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};
