import type { MealType } from "@/types/delivery";

export type ExtraMeal = {
  id: string;
  customerId: string;
  customerName: string;
  mealType: MealType;
  price: number;
  date: string;
};
