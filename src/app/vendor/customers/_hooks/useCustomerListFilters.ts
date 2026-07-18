"use client";

import { useMemo, useState } from "react";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { CustomerStatus } from "@/types/customer";
import type { GetCustomersFilters } from "../_query/customers-api";

export type CustomerStatusFilter = CustomerStatus | "ALL";
export type CustomerSortOption = "NAME" | "STATUS" | "NEWEST";

export const CUSTOMER_SORT_LABELS: Record<CustomerSortOption, string> = {
  NAME: "Name (A–Z)",
  STATUS: "Status",
  NEWEST: "Newest First",
};

// UI sort options are uppercase for display; the backend's Prisma-mapped
// sort keys are lowercase.
const SORT_TO_API: Record<CustomerSortOption, string> = {
  NAME: "name",
  STATUS: "status",
  NEWEST: "newest",
};

// Holds only UI filter state now — searching/status-filtering/sorting all
// happen on the backend, this just shapes the params sent to the query.
export function useCustomerListFilters() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CustomerStatusFilter>("ALL");
  const [sortBy, setSortBy] = useState<CustomerSortOption>("NAME");

  const debouncedQuery = useDebouncedValue(query);

  const filters = useMemo<GetCustomersFilters>(
    () => ({
      search: debouncedQuery.trim() || undefined,
      status: statusFilter !== "ALL" ? statusFilter : undefined,
      sortBy: SORT_TO_API[sortBy],
    }),
    [debouncedQuery, statusFilter, sortBy]
  );

  return { query, setQuery, statusFilter, setStatusFilter, sortBy, setSortBy, filters };
}
