export type InvoiceStatus = "UNPAID" | "PAID";

export type InvoiceItemType = "SUBSCRIPTION" | "EXTRA_MEAL";

export type InvoiceItem = {
  id: number;
  invoiceId: number;
  type: InvoiceItemType;
  description: string;
  mealType: string | null;
  quantity: number | null;
  unitPrice: number | null;
  amount: number;
};

export type Invoice = {
  id: number;
  invoiceNumber: string;
  customerId: number;
  customerName: string;
  subscriptionId: number | null;
  periodStart: string;
  periodEnd: string;
  subscriptionAmount: number;
  extraMealsAmount: number;
  totalAmount: number;
  status: InvoiceStatus;
  paidAt: string | null;
  createdAt: string;
  items: InvoiceItem[];
};

// The backend has no stored "Overdue" status or `dueDate` field — by
// convention the due date is the billing period's end, and an invoice is
// overdue once that date has passed while still UNPAID.
export function getInvoiceDueDate(invoice: Pick<Invoice, "periodEnd">): string {
  return invoice.periodEnd;
}

export function isInvoiceOverdue(invoice: Pick<Invoice, "status" | "periodEnd">): boolean {
  return invoice.status === "UNPAID" && new Date(invoice.periodEnd) < new Date();
}
