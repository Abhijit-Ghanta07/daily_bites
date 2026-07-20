import { authApi, unwrap } from "@/services/interceptor";
import type { Customer, CustomerStatus } from "@/types/customer";
import type { Invoice, InvoiceStatus } from "@/types/invoice";

export type GetCustomersFilters = {
  search?: string;
  status?: CustomerStatus;
  sortBy?: string;
};

export const getCustomers = (filters: GetCustomersFilters = {}) =>
  unwrap<Customer[]>(authApi.get("/customers", { params: filters }));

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

// The customers list cross-references invoices to derive the "Overdue" tile
// (an overdue customer = one with an invoice in OVERDUE status).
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
