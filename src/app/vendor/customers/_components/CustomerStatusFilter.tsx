"use client";

import { cn } from "@/lib/utils";
import type { CustomerStatusFilter as CustomerStatusFilterValue } from "../_hooks/useCustomerListFilters";

const STATUS_FILTERS: { label: string; value: CustomerStatusFilterValue }[] = [
  { label: "All", value: "ALL" },
  { label: "Active", value: "ACTIVE" },
  { label: "Paused", value: "PAUSED" },
];

type CustomerStatusFilterProps = {
  value: CustomerStatusFilterValue;
  onChange: (value: CustomerStatusFilterValue) => void;
};

export function CustomerStatusFilter({ value, onChange }: CustomerStatusFilterProps) {
  return (
    <div className="flex gap-2">
      {STATUS_FILTERS.map((filter) => (
        <button
          key={filter.value}
          type="button"
          onClick={() => onChange(filter.value)}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            value === filter.value
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
