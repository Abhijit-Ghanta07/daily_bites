"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getMealPlans, updateMealPlan, type UpdateMealPlanInput } from "./edit-meal-plan-api";

export function useMealPlansQuery() {
  return useQuery({ queryKey: queryKeys.mealPlans(), queryFn: () => getMealPlans() });
}

export function useUpdateMealPlanMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateMealPlanInput }) =>
      updateMealPlan(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.mealPlans() });
    },
  });
}
