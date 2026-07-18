"use client";

import { useMemo, useState } from "react";

import type { MealTypeFilter } from "@/types/delivery";
import { useDeliveryHistoryQuery } from "../_query/customer-details-query";

function toISODate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

// The backend has no "list all months with deliveries" endpoint, so the
// month dropdown offers the last 12 calendar months rather than months
// derived from data we haven't fetched yet.
function buildMonthOptions() {
  const options = [{ value: "All", label: "All Months" }];
  const cursor = new Date();
  cursor.setDate(1);

  for (let i = 0; i < 12; i++) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`;
    options.push({ value: key, label: formatMonthLabel(key) });
    cursor.setMonth(cursor.getMonth() - 1);
  }

  return options;
}

function getMonthRange(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return {
    from: toISODate(new Date(year, month - 1, 1)),
    to: toISODate(new Date(year, month, 0)),
  };
}

// Default window when no month filter is selected: the trailing 12 months,
// so the initial fetch stays reasonably bounded.
function getDefaultRange() {
  const to = new Date();
  const from = new Date();
  from.setDate(1);
  from.setMonth(from.getMonth() - 11);
  return { from: toISODate(from), to: toISODate(to) };
}

export function useCustomerDeliveryHistory(customerId: number) {
  const [month, setMonth] = useState("All");
  const [mealTypeFilter, setMealTypeFilter] = useState<MealTypeFilter>("ALL");

  const monthOptions = useMemo(() => buildMonthOptions(), []);

  const { from, to } = useMemo(
    () => (month !== "All" ? getMonthRange(month) : getDefaultRange()),
    [month]
  );

  const { data, isLoading: loading, error } = useDeliveryHistoryQuery(from, to);

  const filteredDeliveries = useMemo(() => {
    return (data ?? [])
      .filter((delivery) => delivery.customerId === customerId)
      .filter((delivery) => mealTypeFilter === "ALL" || delivery.mealType === mealTypeFilter)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [data, customerId, mealTypeFilter]);

  return {
    month,
    setMonth,
    monthOptions,
    mealTypeFilter,
    setMealTypeFilter,
    filteredDeliveries,
    loading,
    error,
  };
}
