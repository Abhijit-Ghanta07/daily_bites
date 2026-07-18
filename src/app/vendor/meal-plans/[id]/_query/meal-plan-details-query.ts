"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { deleteMealPlan, getMealPlans, getSubscriptions, type GetSubscriptionsFilters } from "./meal-plan-details-api";

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans(), queryFn: () => getMealPlans() });
}

export function useActiveSubscriptionsQuery(filters: Omit<GetSubscriptionsFilters, "status"> = {}) {
  const merged: GetSubscriptionsFilters = { status: "ACTIVE", ...filters };
  return useQuery({
    queryKey: queryKeys.subscriptions(merged),
    queryFn: () => getSubscriptions(merged),
  });
}

export function useDeleteMealPlanMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMealPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.mealPlans() });
    },
  });
}
