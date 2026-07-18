"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { createExtraMeal, getCustomers, getMealPlans } from "./extra-meal-api";

export function useCustomersQuery() {
  return useQuery({ queryKey: queryKeys.customers(), queryFn: () => getCustomers() });
}

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans(), queryFn: () => getMealPlans() });
}

export function useCreateExtraMealMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExtraMeal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["extra-meals"] });
    },
  });
}
