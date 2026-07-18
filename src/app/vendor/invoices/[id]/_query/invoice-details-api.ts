import { authApi, unwrap } from "@/services/interceptor";
import type { InvoiceDetail } from "@/types/invoice";

export const getInvoiceDetail = (id: number) =>
  unwrap<InvoiceDetail>(authApi.get(`/invoices/detail/${id}`));
