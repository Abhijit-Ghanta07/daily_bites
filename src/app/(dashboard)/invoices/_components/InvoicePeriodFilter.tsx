"use client";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  INVOICE_PERIODS,
  type InvoicePeriod,
} from "../_hooks/useInvoiceFilters";

type InvoicePeriodFilterProps = {
  value: InvoicePeriod;
  onChange: (value: InvoicePeriod) => void;
};

export function InvoicePeriodFilter({
  value,
  onChange,
}: InvoicePeriodFilterProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        {value}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {INVOICE_PERIODS.map((period) => (
          <DropdownMenuItem key={period} onClick={() => onChange(period)}>
            {period === "Custom" ? "Custom Range" : period}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
