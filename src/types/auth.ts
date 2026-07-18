export type Role = "ADMIN" | "VENDOR" | "STAFF";

export type AuthUser = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  whatsappNumber: string | null;
  role: Role;
  isActive: boolean;
  // STAFF accounts belong to a vendor; null for ADMIN/VENDOR accounts.
  vendorId: number | null;
  vendor: { id: number; name: string } | null;
};
