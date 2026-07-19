"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getChecklistForDate, getInvoices } from "./dashboard-api";

export function useDeliveryChecklistQuery(date: string) {
  return useQuery({
    queryKey: queryKeys.deliveryChecklist(date),
    queryFn: () => getChecklistForDate(date),
  });
}

// "Pending" now spans three statuses (GENERATED, UNPAID, OVERDUE) — the
// backend's list filter only takes one status at a time, so this fetches
// everything and filters out PAID client-side rather than firing three
// separate queries.
export function useUnpaidInvoicesQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.invoices(),
    queryFn: () => getInvoices(),
    select: (invoices) => invoices.filter((invoice) => invoice.status !== "PAID"),
    // Staff aren't authorized for /invoices — the dashboard disables this
    // query (and hides the card) for them instead of fetching a 403.
    enabled,
  });
}
