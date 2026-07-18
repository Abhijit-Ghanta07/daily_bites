"use client";

import { useMemo, useState } from "react";

import type { Delivery } from "@/types/delivery";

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

  return {
    selectedIds: visibleSelectedIds,
    selectedCount: visibleSelectedIds.size,
    allSelected,
    toggle,
    toggleAll,
    clear,
  };
}
