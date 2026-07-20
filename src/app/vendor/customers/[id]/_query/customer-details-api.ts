import { ApiError, authApi, unwrap } from "@/services/interceptor";
import type { Customer } from "@/types/customer";
import type { Delivery } from "@/types/delivery";
import type { Invoice } from "@/types/invoice";
import type { Subscription } from "@/types/subscription";

export const getCustomer = (id: number) => unwrap<Customer>(authApi.get(`/customers/${id}`));

// A customer with no subscription yet 404s on this endpoint — that's an
// expected state, not an error, so it resolves to null.
export const getActiveSubscriptionOrNull = async (customerId: number): Promise<Subscription | null> => {
  try {
    return await unwrap<Subscription>(authApi.get(`/subscriptions/${customerId}`));
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};

// The customer-scoped endpoint doesn't nest the customer relation (the
// caller already knows which customer this is), so these rows never carry
// customerName/Phone/Email/Address the way the global invoice list does.
export type CustomerInvoice = Omit<
  Invoice,
  "customerName" | "customerPhone" | "customerEmail" | "customerAddress" | "customerWhatsapp"
>;

export const getCustomerInvoices = (customerId: number) =>
  unwrap<CustomerInvoice[]>(authApi.get(`/invoices/${customerId}`));

// Same nested-customer mapping story as the main delivery history page —
// duplicated here so this route stays colocated, but the query key below is
// shared so both pages hit the same cache entry.
type RawDeliveryLog = Omit<Delivery, "customerName" | "customerPhone" | "customerEmail" | "address"> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

export const getDeliveryHistory = async (from: string, to: string) => {
  const raw = await unwrap<RawDeliveryLog[]>(
    authApi.get("/delivery-logs/history", { params: { from, to } })
  );
  return raw.map((log) => ({
    ...log,
    customerName: log.customer.name,
    customerPhone: log.customer.phone,
    customerEmail: log.customer.email,
    address: log.customer.address,
  }));
};
