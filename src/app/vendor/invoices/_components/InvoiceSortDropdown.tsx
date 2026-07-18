"use client";

import { ArrowUpDown, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { INVOICE_SORT_LABELS, type InvoiceSortOption } from "../_hooks/useInvoiceFilters";

type InvoiceSortDropdownProps = {
  value: InvoiceSortOption;
  onChange: (value: InvoiceSortOption) => void;
};

const SORT_OPTIONS = Object.keys(INVOICE_SORT_LABELS) as InvoiceSortOption[];

export function InvoiceSortDropdown({ value, onChange }: InvoiceSortDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        <ArrowUpDown className="size-4 text-muted-foreground" />
        {INVOICE_SORT_LABELS[value]}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {SORT_OPTIONS.map((option) => (
          <DropdownMenuItem key={option} onClick={() => onChange(option)}>
            {INVOICE_SORT_LABELS[option]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
