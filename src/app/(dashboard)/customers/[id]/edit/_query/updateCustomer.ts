import type { Customer } from "@/types/customer";

/**
 * TODO: replace with a real API call once the customers endpoint exists.
 */
export async function updateCustomer(input: Customer) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
