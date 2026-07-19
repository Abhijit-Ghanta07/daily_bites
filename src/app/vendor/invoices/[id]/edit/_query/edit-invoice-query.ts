"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { updateInvoice, type UpdateInvoiceInput } from "./edit-invoice-api";

export function useUpdateInvoiceMutation(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateInvoiceInput) => updateInvoice(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.invoices() });
      queryClient.invalidateQueries({ queryKey: queryKeys.invoiceDetail(id) });
    },
  });
}
