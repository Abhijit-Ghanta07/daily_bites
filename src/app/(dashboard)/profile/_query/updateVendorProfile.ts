import type { VendorProfile } from "@/types/vendor";

/**
 * TODO: replace with a real API call once the vendor profile endpoint exists.
 */
export async function updateVendorProfile(input: VendorProfile) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const, ...input };
}
