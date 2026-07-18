"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getDeliveryHistory } from "./delivery-history-api";

export function useDeliveryHistoryQuery(from: string, to: string, search?: string) {
  return useQuery({
    queryKey: queryKeys.deliveryHistory(from, to, { search }),
    queryFn: () => getDeliveryHistory(from, to, search),
    // Keep showing the previous range's rows while a new filter loads,
    // instead of flashing an empty state.
    placeholderData: keepPreviousData,
  });
}
