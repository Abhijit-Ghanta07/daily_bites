"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { generateInvoice, getCustomers } from "./generate-invoice-api";

export function useCustomersQuery() {
  return useQuery({ queryKey: queryKeys.customers(), queryFn: () => getCustomers() });
}

export function useGenerateInvoiceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: generateInvoice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });
}
