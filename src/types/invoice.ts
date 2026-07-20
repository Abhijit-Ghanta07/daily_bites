export type InvoiceStatus = "GENERATED" | "UNPAID" | "OVERDUE" | "PAID";

export type InvoiceItemType = "SUBSCRIPTION" | "EXTRA_MEAL";

export type InvoiceItem = {
  id: number;
  invoiceId: number;
  type: InvoiceItemType;
  description: string;
  mealType: string | null;
  date: string | null;
  quantity: number | null;
  unitPrice: number | null;
  amount: number;
  notes: string | null;
};

export type Invoice = {
  id: number;
  invoiceNumber: string;
  customerId: number;
  customerName: string;
  customerPhone: string | null;
  customerEmail: string | null;
  customerAddress: string | null;
  customerWhatsapp: string | null;
  subscriptionId: number | null;
  periodStart: string;
  periodEnd: string;
  subscriptionAmount: number;
  extraMealsAmount: number;
  totalAmount: number;
  status: InvoiceStatus;
  isManual: boolean;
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
export type InvoiceDetail = Omit<
  Invoice,
  "customerName" | "customerPhone" | "customerEmail" | "customerAddress" | "customerWhatsapp"
> & {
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

// The backend has no separate `dueDate` field — by convention the due date
// is the billing period's end.
export function getInvoiceDueDate(invoice: Pick<Invoice, "periodEnd">): string {
  return invoice.periodEnd;
}

// OVERDUE is a real, stored status (flipped by a backend sweep once
// periodEnd passes while still GENERATED/UNPAID) rather than derived here.
export function isInvoiceOverdue(invoice: Pick<Invoice, "status">): boolean {
  return invoice.status === "OVERDUE";
}

const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  GENERATED: "Generated",
  UNPAID: "Unpaid",
  OVERDUE: "Overdue",
  PAID: "Paid",
};

export function formatInvoiceStatus(status: InvoiceStatus): string {
  return INVOICE_STATUS_LABELS[status];
}
