export type Role = "ADMIN" | "VENDOR" | "STAFF";

export type VendorPlan = "FREE";

export type AuthUser = {
  id: number;
  name: string;
  ownerName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  whatsappNumber: string | null;
  role: Role;
  isActive: boolean;
  plan: VendorPlan;
  overdueGraceDays: number;
  autoMarkDeliveredMinutes: number | null;
  notifyNewOrder: boolean;
  notifyPaymentReminders: boolean;
  notifyDeliveryAlerts: boolean;
  notifyMarketingUpdates: boolean;
  // STAFF accounts belong to a vendor; null for ADMIN/VENDOR accounts.
  vendorId: number | null;
  vendor: { id: number; name: string } | null;
};
