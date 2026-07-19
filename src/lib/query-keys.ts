import type { Role } from "@/types/auth";
import type { CustomerStatus } from "@/types/customer";
import type { InvoiceStatus } from "@/types/invoice";
import type { SubscriptionStatus } from "@/types/subscription";

/**
 * Single source of truth for react-query cache keys. Route-local _query
 * files must build their keys from here — several routes fetch the same
 * resource (e.g. customers), and sharing keys is what lets their caches
 * dedupe and lets a mutation in one route invalidate a list in another.
 *
 * Keys are hierarchical: invalidating the prefix (e.g. ["customers"])
 * invalidates every query nested under it.
 */
export const queryKeys = {
  me: ["auth", "me"] as const,

  customers: (filters?: { search?: string; status?: CustomerStatus; sortBy?: string }) =>
    filters && Object.values(filters).some((value) => value !== undefined)
      ? (["customers", filters] as const)
      : (["customers"] as const),
  customer: (id: number) => ["customers", id] as const,

  subscriptions: (filters?: { status?: SubscriptionStatus; mealType?: string; search?: string }) =>
    filters && Object.values(filters).some((value) => value !== undefined)
      ? (["subscriptions", filters] as const)
      : (["subscriptions"] as const),
  activeSubscription: (customerId: number) => ["subscriptions", "active", customerId] as const,

  mealPlans: (search?: string) => (search ? (["meal-plans", { search }] as const) : (["meal-plans"] as const)),

  deliveryChecklist: (date: string, filters?: { search?: string; sortBy?: string }) =>
    filters && Object.values(filters).some((value) => value !== undefined)
      ? (["delivery-logs", "checklist", date, filters] as const)
      : (["delivery-logs", "checklist", date] as const),
  deliveryHistory: (from: string, to: string, filters?: { search?: string }) =>
    filters && Object.values(filters).some((value) => value !== undefined)
      ? (["delivery-logs", "history", from, to, filters] as const)
      : (["delivery-logs", "history", from, to] as const),
  deliveryDetail: (id: number) => ["delivery-logs", "detail", id] as const,

  extraMeals: (date: string) => ["extra-meals", date] as const,
  extraMealsForCustomer: (customerId: number, date: string) =>
    ["extra-meals", "customer", customerId, date] as const,

  invoices: (filters?: { status?: InvoiceStatus; from?: string; to?: string; search?: string; sortBy?: string }) =>
    filters && Object.values(filters).some((value) => value !== undefined)
      ? (["invoices", filters] as const)
      : (["invoices"] as const),
  customerInvoices: (customerId: number) => ["invoices", "customer", customerId] as const,
  invoiceDetail: (id: number) => ["invoices", "detail", id] as const,

  analyticsOverview: ["analytics", "overview"] as const,

  users: (filters?: { role?: Role; vendorId?: number; search?: string; sortBy?: string }) =>
    filters && Object.values(filters).some((value) => value !== undefined)
      ? (["users", filters] as const)
      : (["users"] as const),
  user: (id: number) => ["users", id] as const,
};
