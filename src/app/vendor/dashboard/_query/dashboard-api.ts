import { authApi, unwrap } from "@/services/interceptor";
import type { Delivery, MealType } from "@/types/delivery";
import type { Invoice, InvoiceStatus } from "@/types/invoice";

// The backend nests the customer relation rather than denormalizing
// name/address, so responses are mapped into the frontend's flat Delivery
// shape here. NOTE: the deliveries route declares the same fetcher with the
// same query key — the two share one cache entry, so this returned shape
// must stay identical between them.
type RawDeliveryLog = Omit<Delivery, "customerName" | "customerPhone" | "customerEmail" | "address"> & {
  customer: { name: string; phone: string | null; email: string | null; address: string | null };
};

const toDelivery = (raw: RawDeliveryLog): Delivery => ({
  ...raw,
  customerName: raw.customer.name,
  customerPhone: raw.customer.phone,
  customerEmail: raw.customer.email,
  address: raw.customer.address,
});

export type DailyChecklist = Record<MealType, Delivery[]>;

export const getChecklistForDate = async (date: string) => {
  const raw = await unwrap<Record<MealType, RawDeliveryLog[]>>(
    authApi.get("/delivery-logs", { params: { date } })
  );
  return Object.fromEntries(
    (Object.entries(raw) as [MealType, RawDeliveryLog[]][]).map(([mealType, logs]) => [
      mealType,
      logs.map(toDelivery),
    ])
  ) as DailyChecklist;
};

export type GetInvoicesFilters = {
  status?: InvoiceStatus;
  from?: string;
  to?: string;
};

type InvoiceWithoutCustomerFields = Omit<
  Invoice,
  "customerName" | "customerPhone" | "customerEmail" | "customerAddress" | "customerWhatsapp"
>;
type RawInvoiceListItem = InvoiceWithoutCustomerFields & {
  customer: {
    name: string;
    phone: string | null;
    email: string | null;
    address: string | null;
    whatsappNumber: string | null;
  };
};

// The pending-invoices card fetches everything and filters out PAID
// client-side (see useUnpaidInvoicesQuery), since "pending" now spans
// GENERATED/UNPAID/OVERDUE.
export const getInvoices = async (filters: GetInvoicesFilters = {}) => {
  const raw = await unwrap<RawInvoiceListItem[]>(authApi.get("/invoices", { params: filters }));
  return raw.map((invoice) => ({
    ...invoice,
    customerName: invoice.customer.name,
    customerPhone: invoice.customer.phone,
    customerEmail: invoice.customer.email,
    customerAddress: invoice.customer.address,
    customerWhatsapp: invoice.customer.whatsappNumber,
  }));
};
