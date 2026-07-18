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

export function useUnpaidInvoicesQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.invoices({ status: "UNPAID" }),
    queryFn: () => getInvoices({ status: "UNPAID" }),
    // Staff aren't authorized for /invoices — the dashboard disables this
    // query (and hides the card) for them instead of fetching a 403.
    enabled,
  });
}
