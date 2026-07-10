type AddExtraDeliveryInput = {
  customerId: string;
  mealType: string;
  date: string;
};

/**
 * TODO: replace with a real API call once the deliveries endpoint exists.
 */
export async function addExtraDelivery(input: AddExtraDeliveryInput) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
