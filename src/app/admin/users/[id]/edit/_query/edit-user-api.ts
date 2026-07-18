import { authApi, unwrap } from "@/services/interceptor";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../../../_query/users-api";

export type UpdateUserInput = {
  name?: string;
  email?: string;
  phone?: string;
  // Setting a value changes the password; omitting it leaves it untouched.
  password?: string;
  role?: Role;
  isActive?: boolean;
  address?: string;
  whatsappNumber?: string;
  // number assigns the staff account to that vendor, null unassigns it.
  vendorId?: number | null;
};

export const getUser = (id: number) => unwrap<AdminUser>(authApi.get(`/users/${id}`));

export const updateUser = (id: number, input: UpdateUserInput) =>
  unwrap<AdminUser>(authApi.patch(`/users/${id}`, input));

export const deleteUser = (id: number) => unwrap<null>(authApi.delete(`/users/${id}`));

// Feeds the "assign to vendor" dropdown for staff accounts.
export const getVendors = () =>
  unwrap<AdminUser[]>(authApi.get("/users", { params: { role: "VENDOR" } }));

// The staff accounts working under a given vendor — shown on that vendor's
// edit page so the admin can manage a vendor and their staff in one place.
export const getStaffForVendor = (vendorId: number) =>
  unwrap<AdminUser[]>(authApi.get("/users", { params: { role: "STAFF", vendorId } }));
