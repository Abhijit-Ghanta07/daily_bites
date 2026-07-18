import type { MealType } from "@/types/delivery";

export type ExtraMeal = {
  id: number;
  customerId: number;
  customerName: string;
  customerPhone: string | null;
  customerEmail: string | null;
  customerAddress: string | null;
  mealType: MealType;
  price: number;
  date: string;
  notes: string | null;
};
