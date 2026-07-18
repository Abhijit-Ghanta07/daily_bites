"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getInvoiceDetail } from "./invoice-details-api";

export function useInvoiceDetailQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.invoiceDetail(id),
    queryFn: () => getInvoiceDetail(id),
    enabled: Number.isFinite(id),
  });
}
