"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  getCustomer,
  getDeliveryLogDetail,
  getExtraMealsForCustomerOnDate,
  getMealPlans,
  updateDeliveryNote,
  type UpdateDeliveryNoteInput,
} from "./delivery-details-api";

export function useDeliveryLogDetailQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.deliveryDetail(id),
    queryFn: () => getDeliveryLogDetail(id),
    enabled: Number.isFinite(id),
  });
}

export function useExtraMealsForCustomerQuery(customerId: number, date: string) {
  return useQuery({
    queryKey: queryKeys.extraMealsForCustomer(customerId, date),
    queryFn: () => getExtraMealsForCustomerOnDate(customerId, date),
    enabled: Number.isFinite(customerId) && Boolean(date),
  });
}

export function useCustomerQuery(id: number) {
  return useQuery({
    queryKey: queryKeys.customer(id),
    queryFn: () => getCustomer(id),
    enabled: Number.isFinite(id) && id > 0,
  });
}

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans(), queryFn: () => getMealPlans() });
}

export function useUpdateDeliveryNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateDeliveryNoteInput }) =>
      updateDeliveryNote(id, input),
    onSuccess: () => {
      // Prefix-invalidates the checklist, history and this detail view.
      queryClient.invalidateQueries({ queryKey: ["delivery-logs"] });
    },
  });
}
