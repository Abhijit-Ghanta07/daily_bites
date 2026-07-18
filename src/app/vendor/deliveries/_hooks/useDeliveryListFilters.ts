"use client";

import { useMemo, useState } from "react";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { GetChecklistFilters } from "../_query/deliveries-api";

export type SortDirection = "ASC" | "DESC";

// Sorting only offers name order (status has its own dedicated filter
// dropdown instead) — the backend always sorts by name ascending, DESC is
// applied by reversing the already-sorted list on the frontend.
export const DELIVERY_SORT_LABELS: Record<SortDirection, string> = {
  ASC: "Name (A–Z)",
  DESC: "Name (Z–A)",
};

// Holds only UI filter state — searching/sorting happen on the backend, this
// just shapes the params sent to the checklist query.
export function useDeliveryListFilters() {
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState<SortDirection>("ASC");

  const debouncedSearch = useDebouncedValue(search);

  const apiFilters = useMemo<GetChecklistFilters>(
    () => ({
      search: debouncedSearch.trim() || undefined,
      sortBy: "name",
    }),
    [debouncedSearch]
  );

  return {
    search,
    setSearch,
    sortDirection,
    setSortDirection,
    apiFilters,
  };
}
