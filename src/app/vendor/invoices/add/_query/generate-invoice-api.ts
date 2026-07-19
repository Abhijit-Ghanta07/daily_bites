import { authApi, unwrap } from "@/services/interceptor";
import type { Customer } from "@/types/customer";
import type { Invoice } from "@/types/invoice";

export type CustomInvoiceItemInput = {
  date: string;
  mealType: string;
  quantity?: number;
  price: number;
  notes?: string;
};

export type GenerateInvoiceInput = {
  customerId: number;
  periodStart: string;
  periodEnd: string;
  customItems?: CustomInvoiceItemInput[];
};

// The generate response is scoped to a known customer, so it omits the
// customer relation (no customerName).
export const generateInvoice = (input: GenerateInvoiceInput) =>
  unwrap<Omit<Invoice, "customerName">>(authApi.post("/invoices/generate", input));

// Feeds the customer picker.
export const getCustomers = () => unwrap<Customer[]>(authApi.get("/customers"));
