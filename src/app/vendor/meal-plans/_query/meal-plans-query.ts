"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getMealPlans, getSubscriptions } from "./meal-plans-api";

export function useMealPlansQuery(search?: string) {
  return useQuery({ queryKey: queryKeys.mealPlans(search), queryFn: () => getMealPlans(search) });
}

export function useActiveSubscriptionsQuery() {
  return useQuery({
    queryKey: queryKeys.subscriptions({ status: "ACTIVE" }),
    queryFn: () => getSubscriptions({ status: "ACTIVE" }),
  });
}
