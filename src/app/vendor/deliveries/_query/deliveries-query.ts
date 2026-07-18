"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  getChecklistForDate,
  getExtraMeals,
  updateDeliveryLog,
  type UpdateDeliveryLogInput,
} from "./deliveries-api";

export function useDeliveryChecklistQuery(date: string) {
  return useQuery({
    queryKey: queryKeys.deliveryChecklist(date),
    queryFn: () => getChecklistForDate(date),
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
