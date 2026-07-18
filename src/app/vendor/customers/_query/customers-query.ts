"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getCustomers, getInvoices, type GetCustomersFilters } from "./customers-api";

export function useCustomersQuery(filters: GetCustomersFilters = {}) {
  return useQuery({
    queryKey: queryKeys.customers(filters),
    queryFn: () => getCustomers(filters),
  });
}

export function useInvoicesQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.invoices(),
    queryFn: () => getInvoices(),
    // Staff aren't authorized for /invoices — the customers page disables
    // this query (and hides the Overdue tile) for them.
    enabled,
  });
}
