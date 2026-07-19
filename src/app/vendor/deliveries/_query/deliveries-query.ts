"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  createExtraMeal,
  getChecklistForDate,
  getCustomers,
  getExtraMeals,
  getMealPlans,
  updateDeliveryLog,
  type GetChecklistFilters,
  type UpdateDeliveryLogInput,
} from "./deliveries-api";

export function useDeliveryChecklistQuery(date: string, filters: GetChecklistFilters = {}) {
  return useQuery({
    queryKey: queryKeys.deliveryChecklist(date, filters),
    queryFn: () => getChecklistForDate(date, filters),
  });
}

export function useExtraMealsQuery(date: string) {
  return useQuery({
    queryKey: queryKeys.extraMeals(date),
    queryFn: () => getExtraMeals(date),
  });
}

export function useUpdateDeliveryLogMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateDeliveryLogInput }) =>
      updateDeliveryLog(id, input),
    onSuccess: () => {
      // Prefix-invalidates both the daily checklist and the history range.
      queryClient.invalidateQueries({ queryKey: ["delivery-logs"] });
    },
  });
}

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
