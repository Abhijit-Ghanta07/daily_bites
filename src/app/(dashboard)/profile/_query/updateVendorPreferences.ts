import type { VendorPreferences } from "@/types/vendor";

/**
 * TODO: replace with a real API call once the vendor preferences endpoint exists.
 */
export async function updateVendorPreferences(input: VendorPreferences) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
