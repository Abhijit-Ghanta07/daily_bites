import { authApi, unwrap } from "@/services/interceptor";
import type { AuthUser } from "@/types/auth";
import type { VendorProfile } from "@/types/vendor";
import type { ChangePasswordValues } from "../_types/changePasswordTypes";

export type UpdateMeInput = {
  name?: string;
  ownerName?: string;
  email?: string;
  phone?: string;
  address?: string;
  whatsappNumber?: string;
  password?: string;
};

const updateMe = (input: UpdateMeInput) => unwrap<AuthUser>(authApi.patch("/auth/me", input));

// Persists the vendor's business info via the real /auth/me endpoint.
// Callers are expected to have already resolved `whatsappNumber` (e.g. to
// `phone` when `whatsappSameAsPhone` is set) before calling this. Email and
// plan are intentionally never sent — both are read-only from this form.
export function updateVendorProfile(input: VendorProfile) {
  return updateMe({
    name: input.name,
    ownerName: input.ownerName,
    address: input.address,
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
