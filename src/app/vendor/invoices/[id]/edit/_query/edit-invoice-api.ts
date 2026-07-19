import { authApi, unwrap } from "@/services/interceptor";
import type { InvoiceDetail, InvoiceItemType } from "@/types/invoice";

export type UpdateInvoiceItemInput = {
  type?: InvoiceItemType;
  description: string;
  mealType?: string;
  date?: string;
  quantity?: number;
  unitPrice?: number;
  amount: number;
  notes?: string;
};

export type UpdateInvoiceInput = {
  periodStart?: string;
  periodEnd?: string;
  items: UpdateInvoiceItemInput[];
};

export const updateInvoice = (id: number, input: UpdateInvoiceInput) =>
  unwrap<InvoiceDetail>(authApi.patch(`/invoices/${id}/edit`, input));
