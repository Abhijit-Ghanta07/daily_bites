"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import type { InvoiceStatus } from "@/types/invoice";
import { getInvoiceDetail, updateInvoiceStatus } from "./invoice-details-api";

export function useInvoiceDetailQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.invoiceDetail(id),
    queryFn: () => getInvoiceDetail(id),
    enabled: Number.isFinite(id),
  });
}

export function useUpdateInvoiceStatusMutation(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (status: InvoiceStatus) => updateInvoiceStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.invoiceDetail(id) });
      // Prefix-invalidates the invoices list too, so its status badge/actions
      // stay in sync with whatever just changed here.
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });
}
