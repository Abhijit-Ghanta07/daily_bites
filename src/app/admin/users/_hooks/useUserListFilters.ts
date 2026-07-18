"use client";

import { useMemo, useState } from "react";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";

export type UserSortOption = "NAME" | "ROLE" | "NEWEST";

export const USER_SORT_LABELS: Record<UserSortOption, string> = {
  NAME: "Name (A–Z)",
  ROLE: "Role",
  NEWEST: "Newest First",
};

const SORT_TO_API: Record<UserSortOption, string> = {
  NAME: "name",
  ROLE: "role",
  NEWEST: "newest",
};

// Holds only UI filter state — searching/sorting happen on the backend, this
// just shapes the params sent to the query.
export function useUserListFilters() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<UserSortOption>("NAME");

  const debouncedQuery = useDebouncedValue(query);

  const searchAndSort = useMemo(
    () => ({
      search: debouncedQuery.trim() || undefined,
      sortBy: SORT_TO_API[sortBy],
    }),
    [debouncedQuery, sortBy]
  );

  return { query, setQuery, sortBy, setSortBy, searchAndSort };
}
