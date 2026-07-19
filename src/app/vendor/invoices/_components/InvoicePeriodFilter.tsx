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

function labelForPeriod(period: InvoicePeriod): string {
  if (period === "Custom") return "Custom Range";
  if (period === "All") return "All Invoices";
  return period;
}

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
        {labelForPeriod(value)}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {INVOICE_PERIODS.map((period) => (
          <DropdownMenuItem key={period} onClick={() => onChange(period)}>
            {labelForPeriod(period)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
