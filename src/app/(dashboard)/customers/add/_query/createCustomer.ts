import type { CustomerMealType, CustomerPricingMode } from "@/types/customer";

type CreateCustomerInput = {
  name: string;
  phone: string;
  address: string;
  note: string;
  avatarUrl: string | null;
  mealTypes: CustomerMealType[];
  pricingMode: CustomerPricingMode;
  combinedMonthlyPrice: number;
};

/**
 * TODO: replace with a real API call once the customers endpoint exists.
 */
export async function createCustomer(input: CreateCustomerInput) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
