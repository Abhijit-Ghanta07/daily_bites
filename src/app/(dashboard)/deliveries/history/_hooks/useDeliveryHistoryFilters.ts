"use client";

import { useMemo, useState } from "react";

import { DELIVERIES } from "@/lib/mock-data/deliveries";

function getMonthKey(date: string) {
  return date.slice(0, 7);
}

function formatMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function useDeliveryHistoryFilters() {
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [month, setMonth] = useState("All");

  const monthOptions = useMemo(() => {
    const keys = Array.from(
      new Set(DELIVERIES.map((delivery) => getMonthKey(delivery.date)))
    ).sort((a, b) => (a < b ? 1 : -1));

    return [
      { value: "All", label: "All Months" },
      ...keys.map((key) => ({ value: key, label: formatMonthLabel(key) })),
    ];
  }, []);

  const sortedDeliveries = useMemo(
    () => [...DELIVERIES].sort((a, b) => (a.date < b.date ? 1 : -1)),
    []
  );

  const filteredDeliveries = useMemo(() => {
    const q = query.toLowerCase();
    return sortedDeliveries.filter((delivery) => {
      const matchesQuery = delivery.customerName.toLowerCase().includes(q);
      const matchesDate = !date || delivery.date === date;
      const matchesMonth =
        month === "All" || getMonthKey(delivery.date) === month;
      return matchesQuery && matchesDate && matchesMonth;
    });
  }, [sortedDeliveries, query, date, month]);

  return {
    query,
    setQuery,
    date,
    setDate,
    month,
    setMonth,
    monthOptions,
    filteredDeliveries,
  };
}
