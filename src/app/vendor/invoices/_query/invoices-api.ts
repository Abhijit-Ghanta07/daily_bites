import { authApi, unwrap } from "@/services/interceptor";
import type { Invoice, InvoiceStatus } from "@/types/invoice";

export type GetInvoicesFilters = {
  status?: InvoiceStatus;
  from?: string;
  to?: string;
};

// The backend's global list endpoint nests the customer relation; map it to
// the flat customerName the frontend Invoice type carries.
type InvoiceWithoutCustomerName = Omit<Invoice, "customerName">;
type RawInvoiceListItem = InvoiceWithoutCustomerName & { customer: { name: string } };

export const getInvoices = async (filters: GetInvoicesFilters = {}) => {
  const raw = await unwrap<RawInvoiceListItem[]>(authApi.get("/invoices", { params: filters }));
  return raw.map((invoice) => ({ ...invoice, customerName: invoice.customer.name }));
};
