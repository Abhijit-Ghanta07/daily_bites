type AddExtraMealInput = {
  customerId: string;
  customerName: string;
  mealType: string;
  price: number;
};

/**
 * TODO: replace with a real API call once the extra-meals endpoint exists.
 */
export async function addExtraMeal(input: AddExtraMealInput) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
