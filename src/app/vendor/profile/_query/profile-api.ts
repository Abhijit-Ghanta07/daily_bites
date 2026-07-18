import { authApi, unwrap } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import type { VendorPreferences, VendorProfile } from "@/types/vendor";
import type { ChangePasswordValues } from "../_types/changePasswordTypes";

export type UpdateMeInput = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  whatsappNumber?: string;
  password?: string;
};

const updateMe = (input: UpdateMeInput) => unwrap<AuthUser>(authApi.patch("/auth/me", input));

/**
 * Persists the vendor's personal info via the real /auth/me endpoint.
 *
 * Callers are expected to have already resolved `whatsappNumber` (e.g. to
 * `phone` when `whatsappSameAsPhone` is set) before calling this.
 *
 * The form has no `address` field, so it's intentionally left out of the
 * payload — updateMe is a partial PATCH, so omitting it leaves the vendor's
 * existing address untouched server-side.
 */
export function updateVendorProfile(input: VendorProfile) {
  return updateMe({
    name: input.name,
    phone: input.phone,
    whatsappNumber: input.whatsappNumber,
  });
}

/**
 * The backend has no "verify current password" check — updateMe accepts the
 * new password directly. `currentPassword` is still collected in the UI for
 * confirmation purposes, but only `newPassword` is ever sent.
 */
export function changePassword(values: ChangePasswordValues) {
  return updateMe({ password: values.newPassword });
}

/**
 * LOCAL-ONLY no-op: the backend has no field for notification preferences,
 * so toggles live purely in client state and are never persisted.
 */
export async function updateVendorPreferences(input: VendorPreferences) {
  return { success: true as const, ...input };
}
