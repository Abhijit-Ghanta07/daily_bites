import { authApi, unwrap } from "@/services/interceptor";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../../_query/users-api";

export type CreateUserInput = {
  name: string;
  email?: string;
  phone?: string;
  password: string;
  role: Role;
  address?: string;
  whatsappNumber?: string;
  // Required semantics live on the backend: only STAFF may carry a vendorId.
  vendorId?: number;
};

export const createUser = (input: CreateUserInput) =>
  unwrap<AdminUser>(authApi.post("/users", input));

// Feeds the "assign to vendor" dropdown when onboarding staff.
export const getVendors = () =>
  unwrap<AdminUser[]>(authApi.get("/users", { params: { role: "VENDOR" } }));
