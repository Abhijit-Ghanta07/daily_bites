import { authApi, unwrap } from "@/services/interceptor";
import type { AuthUser, Role } from "@/types/auth";

// The users module returns the same shape as /auth/me plus timestamps.
export type AdminUser = AuthUser & {
  createdAt: string;
  updatedAt: string;
};

export type GetUsersFilters = {
  role?: Role;
  vendorId?: number;
  search?: string;
  sortBy?: string;
};

export const getUsers = (filters: GetUsersFilters = {}) =>
  unwrap<AdminUser[]>(authApi.get("/users", { params: filters }));

export const deleteUser = (id: number) => unwrap<null>(authApi.delete(`/users/${id}`));

// Quick enable/disable toggle from the list table — the full edit form has
// its own richer update call for everything else.
export const setUserActive = (id: number, isActive: boolean) =>
  unwrap<AdminUser>(authApi.patch(`/users/${id}`, { isActive }));
