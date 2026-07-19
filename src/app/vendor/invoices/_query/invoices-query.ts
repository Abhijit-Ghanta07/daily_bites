"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import type { InvoiceStatus } from "@/types/invoice";
import { getInvoices, updateInvoiceStatus, type GetInvoicesFilters } from "./invoices-api";

export function useInvoicesQuery(filters: GetInvoicesFilters = {}) {
  return useQuery({
    queryKey: queryKeys.invoices(filters),
    queryFn: () => getInvoices(filters),
    // Keep showing the previous period's rows while a new filter loads,
    // instead of flashing an empty state.
    placeholderData: keepPreviousData,
  });
}

export function useUpdateInvoiceStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: InvoiceStatus }) =>
      updateInvoiceStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });
}
