export type InvoiceStatus = "Paid" | "Unpaid" | "Overdue";

export type InvoicePeriodTag = "This Month" | "Last Month";

export type Invoice = {
  id: string;
  customerId: string;
  customerName: string;
  invoiceNumber: string;
  amount: number;
  issuedDate: string;
  dueDate: string;
  status: InvoiceStatus;
  periodTag: InvoicePeriodTag;
};
