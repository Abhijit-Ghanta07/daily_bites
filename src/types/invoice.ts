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
  customerPhone: string | null;
  customerEmail: string | null;
  customerAddress: string | null;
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

// A delivered meal this invoice was generated from — only present for
// PER_MEAL subscriptions (MONTHLY billing has no per-delivery breakdown,
// just the flat rate on the "SUBSCRIPTION" item).
export type InvoiceDeliveryLogLite = {
  id: number;
  mealType: string;
  date: string;
};

// One of this invoice's billed guest/extra meals, each with its own date and
// price (unlike subscription items, these were never aggregated).
export type InvoiceExtraMealLite = {
  id: number;
  mealType: string;
  date: string;
  price: number;
};

// The single-invoice detail endpoint's shape — the customer relation and the
// underlying delivery/extra-meal records, for a full itemized breakdown.
export type InvoiceDetail = Omit<Invoice, "customerName" | "customerPhone" | "customerEmail" | "customerAddress"> & {
  customer: {
    name: string;
    phone: string | null;
    email: string | null;
    address: string | null;
    whatsappNumber: string | null;
  };
  deliveryLogs: InvoiceDeliveryLogLite[];
  extraMeals: InvoiceExtraMealLite[];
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
