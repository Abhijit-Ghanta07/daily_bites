import { authApi, unwrap } from "@/services/interceptor";
import type { InvoiceDetail, InvoiceStatus } from "@/types/invoice";

export const getInvoiceDetail = (id: number) =>
  unwrap<InvoiceDetail>(authApi.get(`/invoices/detail/${id}`));

// The PATCH response doesn't nest the customer relation (see includeDetails
// on the backend) — callers rely on the invalidated detail refetch instead
// of trusting this response's shape.
export const updateInvoiceStatus = (id: number, status: InvoiceStatus) =>
  unwrap<{ id: number; status: InvoiceStatus }>(authApi.patch(`/invoices/${id}`, { status }));
