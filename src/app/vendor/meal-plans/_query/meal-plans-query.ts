"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getMealPlans, getSubscriptions } from "./meal-plans-api";

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans, queryFn: getMealPlans });
}

export function useActiveSubscriptionsQuery() {
  return useQuery({
    queryKey: queryKeys.subscriptions("ACTIVE"),
    queryFn: () => getSubscriptions("ACTIVE"),
  });
}
