"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { deleteMealPlan, getCustomers, getMealPlans, getSubscriptions } from "./meal-plan-details-api";

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans, queryFn: getMealPlans });
}

export function useActiveSubscriptionsQuery() {
  return useQuery({
    queryKey: queryKeys.subscriptions("ACTIVE"),
    queryFn: () => getSubscriptions("ACTIVE"),
  });
}

export function useCustomersQuery() {
  return useQuery({ queryKey: queryKeys.customers, queryFn: getCustomers });
}

export function useDeleteMealPlanMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMealPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.mealPlans });
    },
  });
}
