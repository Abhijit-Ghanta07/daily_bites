import type { MealType } from "@/types/delivery";

export type CustomerStatus = "Active" | "Paused" | "Overdue";

export type CustomerMealTypeStatus = "Active" | "Stopped";

export type CustomerPricingMode = "individual" | "combined";

export type CustomerMealType = {
  type: MealType;
  status: CustomerMealTypeStatus;
  monthlyPrice: number;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  address: string;
  note: string;
  avatarUrl: string | null;
  status: CustomerStatus;
  mealTypes: CustomerMealType[];
  pricingMode: CustomerPricingMode;
  combinedMonthlyPrice: number;
};
