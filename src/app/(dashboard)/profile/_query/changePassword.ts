import type { ChangePasswordValues } from "../_types/changePasswordTypes";

/**
 * TODO: replace with a real API call once the auth endpoint exists.
 */
export async function changePassword(values: ChangePasswordValues) {
  void values;
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true as const };
}
