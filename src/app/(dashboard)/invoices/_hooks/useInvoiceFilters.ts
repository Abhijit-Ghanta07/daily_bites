"use client";

import { useMemo, useState } from "react";

import { INVOICES } from "@/lib/mock-data/invoices";
import type { InvoicePeriodTag } from "@/types/invoice";

export type InvoicePeriod = InvoicePeriodTag | "Custom";

export const INVOICE_PERIODS: InvoicePeriod[] = [
  "This Month",
  "Last Month",
  "Custom",
];

export function useInvoiceFilters() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<InvoicePeriod>("This Month");

  const periodInvoices = useMemo(() => {
    if (period === "Custom") return INVOICES;
    return INVOICES.filter((invoice) => invoice.periodTag === period);
  }, [period]);

  const filteredInvoices = useMemo(() => {
    const q = query.toLowerCase();
    return periodInvoices.filter(
      (invoice) =>
        invoice.customerName.toLowerCase().includes(q) ||
        invoice.invoiceNumber.toLowerCase().includes(q)
    );
  }, [periodInvoices, query]);

  const summary = useMemo(() => {
    const unpaid = periodInvoices
      .filter((invoice) => invoice.status !== "Paid")
      .reduce((sum, invoice) => sum + invoice.amount, 0);
    const collected = periodInvoices
      .filter((invoice) => invoice.status === "Paid")
      .reduce((sum, invoice) => sum + invoice.amount, 0);
    return { unpaid, collected };
  }, [periodInvoices]);

  return { query, setQuery, period, setPeriod, filteredInvoices, summary };
}
