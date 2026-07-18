"use client";

import { ArrowUpDown, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CUSTOMER_SORT_LABELS, type CustomerSortOption } from "../_hooks/useCustomerListFilters";

type CustomerSortDropdownProps = {
  value: CustomerSortOption;
  onChange: (value: CustomerSortOption) => void;
};

const SORT_OPTIONS = Object.keys(CUSTOMER_SORT_LABELS) as CustomerSortOption[];

export function CustomerSortDropdown({ value, onChange }: CustomerSortDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        <ArrowUpDown className="size-4 text-muted-foreground" />
        {CUSTOMER_SORT_LABELS[value]}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {SORT_OPTIONS.map((option) => (
          <DropdownMenuItem key={option} onClick={() => onChange(option)}>
            {CUSTOMER_SORT_LABELS[option]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
