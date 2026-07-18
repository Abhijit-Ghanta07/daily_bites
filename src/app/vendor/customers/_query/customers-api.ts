import { authApi, unwrap } from "@/services/interceptor";
import type { Customer } from "@/types/customer";
import type { Invoice, InvoiceStatus } from "@/types/invoice";

export const getCustomers = () => unwrap<Customer[]>(authApi.get("/customers"));

export type GetInvoicesFilters = {
  status?: InvoiceStatus;
  from?: string;
  to?: string;
};

type InvoiceWithoutCustomerName = Omit<Invoice, "customerName">;
type RawInvoiceListItem = InvoiceWithoutCustomerName & { customer: { name: string } };

// The customers list cross-references invoices to derive the "Overdue" tile
// (an overdue customer = one with an UNPAID invoice past its period end).
export const getInvoices = async (filters: GetInvoicesFilters = {}) => {
  const raw = await unwrap<RawInvoiceListItem[]>(authApi.get("/invoices", { params: filters }));
  return raw.map((invoice) => ({ ...invoice, customerName: invoice.customer.name }));
};
