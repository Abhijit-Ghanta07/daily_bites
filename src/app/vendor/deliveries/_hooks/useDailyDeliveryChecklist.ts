"use client";

import { ApiError } from "@/services/interceptor";
import type { Delivery, DeliveryStatus, MealType } from "@/types/delivery";
import {
  useDeliveryChecklistQuery,
  useUpdateDeliveryLogMutation,
} from "../_query/deliveries-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

export function useDailyDeliveryChecklist() {
  const today = getTodayDate();

  const { data, isLoading, error } = useDeliveryChecklistQuery(today);
  const updateDeliveryLogMutation = useUpdateDeliveryLogMutation();

  const checklist: Record<MealType, Delivery[]> = {
    BREAKFAST: data?.BREAKFAST ?? [],
    LUNCH: data?.LUNCH ?? [],
    DINNER: data?.DINNER ?? [],
  };

  // Returns a human-readable error message on failure (e.g. a 409 from an
  // invalid transition) so the checklist row can surface it, or null on
  // success — the mutation invalidates the checklist cache, which refetches.
  async function updateStatus(
    deliveryId: number,
    status: DeliveryStatus
  ): Promise<string | null> {
    try {
      await updateDeliveryLogMutation.mutateAsync({ id: deliveryId, input: { status } });
      return null;
    } catch (err) {
      return err instanceof ApiError ? err.message : "Failed to update delivery status.";
    }
  }

  return {
    checklist,
    updateStatus,
    mealTypes: MEAL_TYPES,
    loading: isLoading,
    error,
    today,
  };
}
