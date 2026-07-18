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
type ExtraMealCustomerFields = "customerName" | "customerPhone" | "customerEmail" | "customerAddress";
type RawExtraMeal = Omit<ExtraMeal, ExtraMealCustomerFields> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

export const createExtraMeal = async (input: AddExtraMealInput): Promise<ExtraMeal> => {
  const raw = await unwrap<RawExtraMeal>(authApi.post("/extra-meals", input));
  return {
    ...raw,
    customerName: raw.customer.name,
    customerPhone: raw.customer.phone,
    customerEmail: raw.customer.email,
    customerAddress: raw.customer.address,
  };
};

// Feeds the customer picker.
export const getCustomers = () => unwrap<Customer[]>(authApi.get("/customers"));

// Used only to suggest a default price per meal type (MealPlan.basePrice).
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));
