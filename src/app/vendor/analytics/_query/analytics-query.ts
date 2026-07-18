"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getOverview } from "./analytics-api";

export function useAnalyticsOverviewQuery() {
  return useQuery({ queryKey: queryKeys.analyticsOverview, queryFn: getOverview });
}
