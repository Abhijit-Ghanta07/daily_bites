"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  getActiveSubscriptionOrNull,
  getCustomer,
  getMealPlans,
  updateCustomerWithSubscription,
} from "./edit-customer-api";

export function useCustomerQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.customer(id),
    queryFn: () => getCustomer(id),
    enabled: Number.isFinite(id),
  });
}

export function useActiveSubscriptionQuery(customerId: number) {
  return useQuery({
    queryKey: queryKeys.activeSubscription(customerId),
    queryFn: () => getActiveSubscriptionOrNull(customerId),
    enabled: Number.isFinite(customerId),
  });
}

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans(), queryFn: () => getMealPlans() });
}

export function useUpdateCustomerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCustomerWithSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.customers() });
      queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions() });
    },
  });
}
