"use client";

import { cn } from "@/lib/utils";
import type { InvoiceStatusFilter as InvoiceStatusFilterValue } from "../_hooks/useInvoiceFilters";

const STATUS_FILTERS: { label: string; value: InvoiceStatusFilterValue }[] = [
  { label: "All", value: "ALL" },
  { label: "Unpaid", value: "UNPAID" },
  { label: "Paid", value: "PAID" },
];

type InvoiceStatusFilterProps = {
  value: InvoiceStatusFilterValue;
  onChange: (value: InvoiceStatusFilterValue) => void;
};

export function InvoiceStatusFilter({ value, onChange }: InvoiceStatusFilterProps) {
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
