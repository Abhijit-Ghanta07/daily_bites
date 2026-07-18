"use client";

import { useMemo, useState } from "react";

import { useInvoicesQuery } from "../_query/invoices-query";

export type InvoicePeriod = "This Month" | "Last Month" | "Custom";

export const INVOICE_PERIODS: InvoicePeriod[] = [
  "This Month",
  "Last Month",
  "Custom",
];

// Formats as "YYYY-MM-DD" using local date parts (avoids the UTC-shift bugs
// that `toISOString()` introduces for day-level dates).
function toDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// "Custom" has no date-range picker in the UI yet, so it's treated as
// "no period filter" (fetch everything) rather than a specific range.
function getPeriodRange(period: InvoicePeriod): { from?: string; to?: string } {
  if (period === "Custom") return {};

  const now = new Date();
  const monthOffset = period === "Last Month" ? -1 : 0;
  const start = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const end = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);

  return { from: toDateString(start), to: toDateString(end) };
}

export function useInvoiceFilters() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<InvoicePeriod>("This Month");

  const { from, to } = useMemo(() => getPeriodRange(period), [period]);

  const { data, isLoading: loading, error } = useInvoicesQuery({ from, to });

  const periodInvoices = useMemo(() => data ?? [], [data]);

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
      .filter((invoice) => invoice.status === "UNPAID")
      .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
    const collected = periodInvoices
      .filter((invoice) => invoice.status === "PAID")
      .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
    return { unpaid, collected };
  }, [periodInvoices]);

  return {
    query,
    setQuery,
    period,
    setPeriod,
    filteredInvoices,
    summary,
    loading,
    error,
  };
}
