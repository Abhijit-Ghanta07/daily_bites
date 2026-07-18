"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { createMealPlan } from "./create-meal-plan-api";

export function useCreateMealPlanMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMealPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.mealPlans() });
    },
  });
}
