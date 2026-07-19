"use client";

import { useMemo, useState } from "react";

import type { Delivery, DeliveryStatus } from "@/types/delivery";

// The natural forward step for each non-terminal status — lets a mixed
// selection (some SCHEDULED, some OUT_FOR_DELIVERY, ...) offer one bulk
// button per status actually present, instead of requiring every selected
// row to already share the same status.
const FORWARD_NEXT_STATUS: Partial<Record<DeliveryStatus, DeliveryStatus>> = {
  SCHEDULED: "PREPARING",
  PREPARING: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "DELIVERED",
};

const NON_TERMINAL_STATUSES: DeliveryStatus[] = ["SCHEDULED", "PREPARING", "OUT_FOR_DELIVERY"];

export type BulkActionGroup = {
  status: DeliveryStatus;
  ids: number[];
};

export function useDeliverySelection(deliveries: Delivery[]) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  // Ids can go stale (search/meal-type/status filter hides a row, or a
  // status update moves it) without an explicit deselect, so everything
  // below is derived from the intersection with what's actually visible
  // right now rather than trusting selectedIds directly.
  const visibleSelectedIds = useMemo(
    () => new Set([...selectedIds].filter((id) => deliveries.some((delivery) => delivery.id === id))),
    [selectedIds, deliveries]
  );

  const allSelected = deliveries.length > 0 && visibleSelectedIds.size === deliveries.length;

  function toggle(deliveryId: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(deliveryId)) next.delete(deliveryId);
      else next.add(deliveryId);
      return next;
    });
  }

  function toggleAll() {
    setSelectedIds(allSelected ? new Set() : new Set(deliveries.map((delivery) => delivery.id)));
  }

  function clear() {
    setSelectedIds(new Set());
  }

  const selectedDeliveries = useMemo(
    () => deliveries.filter((delivery) => visibleSelectedIds.has(delivery.id)),
    [deliveries, visibleSelectedIds]
  );

  // Groups the selection by its natural forward action — e.g. selecting 3
  // SCHEDULED rows and 2 OUT_FOR_DELIVERY rows offers both "Mark Preparing
  // (3)" and "Mark Delivered (2)", each applying only to the ids it's
  // actually valid for rather than the whole selection.
  const bulkActionGroups = useMemo<BulkActionGroup[]>(() => {
    const idsByStatus = new Map<DeliveryStatus, number[]>();
    for (const delivery of selectedDeliveries) {
      const nextStatus = FORWARD_NEXT_STATUS[delivery.status];
      if (!nextStatus) continue;
      const ids = idsByStatus.get(nextStatus) ?? [];
      ids.push(delivery.id);
      idsByStatus.set(nextStatus, ids);
    }
    return Array.from(idsByStatus.entries()).map(([status, ids]) => ({ status, ids }));
  }, [selectedDeliveries]);

  // Cancel is valid from any non-terminal status, so it's grouped separately
  // rather than tied to one specific current status.
  const cancellableIds = useMemo(
    () =>
      selectedDeliveries
        .filter((delivery) => NON_TERMINAL_STATUSES.includes(delivery.status))
        .map((delivery) => delivery.id),
    [selectedDeliveries]
  );

  return {
    selectedIds: visibleSelectedIds,
    selectedCount: visibleSelectedIds.size,
    allSelected,
    toggle,
    toggleAll,
    clear,
    bulkActionGroups,
    cancellableIds,
  };
}
