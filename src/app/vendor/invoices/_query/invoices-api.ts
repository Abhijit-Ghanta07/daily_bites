import { authApi, unwrap } from "@/services/interceptor";
import type { Invoice, InvoiceStatus } from "@/types/invoice";

export type GetInvoicesFilters = {
  status?: InvoiceStatus;
  from?: string;
  to?: string;
  search?: string;
  sortBy?: string;
};

// The backend's global list endpoint nests the customer relation; map it to
// the flat customer fields the frontend Invoice type carries.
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

// The PATCH response doesn't nest the customer relation (see includeDetails
// on the backend), so this omits the customer-derived fields rather than
// lying about them — callers rely on the invalidated list refetch anyway.
export const updateInvoiceStatus = (id: number, status: InvoiceStatus) =>
  unwrap<InvoiceWithoutCustomerFields>(authApi.patch(`/invoices/${id}`, { status }));
