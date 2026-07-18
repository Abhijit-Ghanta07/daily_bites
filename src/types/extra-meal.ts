import type { MealType } from "@/types/delivery";

export type ExtraMeal = {
  id: number;
  customerId: number;
  customerName: string;
  mealType: MealType;
  price: number;
  date: string;
  notes: string | null;
};
