"use client";

import { ApiError } from "@/services/interceptor";
import type { Delivery, DeliveryStatus, MealType } from "@/types/delivery";
import type { GetChecklistFilters } from "../_query/deliveries-api";
import {
  useDeliveryChecklistQuery,
  useUpdateDeliveryLogMutation,
} from "../_query/deliveries-query";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

export function useDailyDeliveryChecklist(filters: GetChecklistFilters = {}) {
  const today = getTodayDate();

  const { data, isLoading, error } = useDeliveryChecklistQuery(today, filters);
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
    status: DeliveryStatus,
    rejectionNote?: string
  ): Promise<string | null> {
    try {
      await updateDeliveryLogMutation.mutateAsync({ id: deliveryId, input: { status, rejectionNote } });
      return null;
    } catch (err) {
      return err instanceof ApiError ? err.message : "Failed to update delivery status.";
    }
  }

  // The backend has no bulk-update endpoint, so this fires one PATCH per
  // delivery and reports how many failed rather than rolling anything back.
  async function bulkUpdateStatus(
    deliveryIds: number[],
    status: DeliveryStatus
  ): Promise<string | null> {
    const results = await Promise.allSettled(
      deliveryIds.map((id) => updateDeliveryLogMutation.mutateAsync({ id, input: { status } }))
    );
    const failedCount = results.filter((result) => result.status === "rejected").length;
    if (failedCount === 0) return null;
    return `Failed to update ${failedCount} of ${deliveryIds.length} deliveries.`;
  }

  return {
    checklist,
    updateStatus,
    bulkUpdateStatus,
    mealTypes: MEAL_TYPES,
    loading: isLoading,
    error,
    today,
  };
}
