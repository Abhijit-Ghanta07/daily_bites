"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { createCustomerWithSubscription, getMealPlans } from "./create-customer-api";

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans(), queryFn: () => getMealPlans() });
}

export function useCreateCustomerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCustomerWithSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.customers() });
      queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions() });
    },
  });
}
