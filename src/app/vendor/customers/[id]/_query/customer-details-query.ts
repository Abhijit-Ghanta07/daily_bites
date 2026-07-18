"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  getActiveSubscriptionOrNull,
  getCustomer,
  getCustomerInvoices,
  getDeliveryHistory,
} from "./customer-details-api";

export function useCustomerQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.customer(id),
    queryFn: () => getCustomer(id),
    enabled: Number.isFinite(id),
  });
}

export function useActiveSubscriptionQuery(customerId: number, enabled = true) {
  return useQuery({
    queryKey: queryKeys.activeSubscription(customerId),
    queryFn: () => getActiveSubscriptionOrNull(customerId),
    enabled: enabled && Number.isFinite(customerId),
  });
}

export function useCustomerInvoicesQuery(customerId: number, enabled = true) {
  return useQuery({
    queryKey: queryKeys.customerInvoices(customerId),
    queryFn: () => getCustomerInvoices(customerId),
    enabled: enabled && Number.isFinite(customerId),
  });
}

export function useDeliveryHistoryQuery(from: string, to: string) {
  return useQuery({
    queryKey: queryKeys.deliveryHistory(from, to),
    queryFn: () => getDeliveryHistory(from, to),
    placeholderData: keepPreviousData,
  });
}
