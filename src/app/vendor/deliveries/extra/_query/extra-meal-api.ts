import { authApi, unwrap } from "@/services/interceptor";
import type { Customer } from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { ExtraMeal } from "@/types/extra-meal";
import type { MealPlan } from "@/types/meal-plan";

export type AddExtraMealInput = {
  customerId: number;
  mealType: MealType;
  date: string;
  price: number;
  notes?: string;
};

// The backend nests the customer relation; map to the flat ExtraMeal shape.
type RawExtraMeal = Omit<ExtraMeal, "customerName"> & { customer: { name: string } };

export const createExtraMeal = async (input: AddExtraMealInput): Promise<ExtraMeal> => {
  const raw = await unwrap<RawExtraMeal>(authApi.post("/extra-meals", input));
  return { ...raw, customerName: raw.customer.name };
};

// Feeds the customer picker.
export const getCustomers = () => unwrap<Customer[]>(authApi.get("/customers"));

// Used only to suggest a default price per meal type (MealPlan.basePrice).
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));
