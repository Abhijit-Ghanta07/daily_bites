"use client";

import { useMemo, useState } from "react";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useInvoicesQuery } from "../_query/invoices-query";

export type InvoicePeriod = "All" | "This Month" | "Last Month" | "Custom";

export const INVOICE_PERIODS: InvoicePeriod[] = [
  "All",
  "This Month",
  "Last Month",
  "Custom",
];

export type InvoiceStatusFilter = "ALL" | "GENERATED" | "UNPAID" | "OVERDUE" | "PAID";

export type InvoiceSortOption = "DUE_DATE" | "AMOUNT" | "CUSTOMER";

export const INVOICE_SORT_LABELS: Record<InvoiceSortOption, string> = {
  DUE_DATE: "Due Date",
  AMOUNT: "Amount",
  CUSTOMER: "Customer Name",
};

const SORT_TO_API: Record<InvoiceSortOption, string> = {
  DUE_DATE: "dueDate",
  AMOUNT: "amount",
  CUSTOMER: "customer",
};

// Formats as "YYYY-MM-DD" using local date parts (avoids the UTC-shift bugs
// that `toISOString()` introduces for day-level dates).
function toDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// "All" has no range at all, and "Custom" has no date-range picker in the
// UI yet — both are treated as "no period filter" (fetch everything)
// rather than a specific range.
function getPeriodRange(period: InvoicePeriod): { from?: string; to?: string } {
  if (period === "Custom" || period === "All") return {};

  const now = new Date();
  const monthOffset = period === "Last Month" ? -1 : 0;
  const start = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const end = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);

  return { from: toDateString(start), to: toDateString(end) };
}

export function useInvoiceFilters() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<InvoicePeriod>("This Month");
  const [statusFilter, setStatusFilter] = useState<InvoiceStatusFilter>("ALL");
  const [sortBy, setSortBy] = useState<InvoiceSortOption>("DUE_DATE");

  const { from, to } = useMemo(() => getPeriodRange(period), [period]);
  const debouncedQuery = useDebouncedValue(query);

  // Summary tiles reflect the whole period regardless of the status/search
  // filters, so they're fetched separately from the (backend-filtered) list.
  const {
    data: periodInvoices,
    isLoading: summaryLoading,
    error: summaryError,
  } = useInvoicesQuery({ from, to });

  const {
    data: filteredInvoices,
    isLoading: listLoading,
    error: listError,
  } = useInvoicesQuery({
    from,
    to,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
    search: debouncedQuery.trim() || undefined,
    sortBy: SORT_TO_API[sortBy],
  });

  const summary = useMemo(() => {
    const invoices = periodInvoices ?? [];
    // GENERATED, UNPAID and OVERDUE are all still-outstanding balances —
    // only PAID is excluded.
    const unpaid = invoices
      .filter((invoice) => invoice.status !== "PAID")
      .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
    const collected = invoices
      .filter((invoice) => invoice.status === "PAID")
      .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
    return { unpaid, collected };
  }, [periodInvoices]);

  return {
    query,
    setQuery,
    period,
    setPeriod,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    filteredInvoices: filteredInvoices ?? [],
    summary,
    loading: summaryLoading || listLoading,
    error: summaryError ?? listError,
  };
}
