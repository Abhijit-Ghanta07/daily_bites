"use client";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DELIVERY_SORT_LABELS, type SortDirection } from "../_hooks/useDeliveryListFilters";

const SORT_OPTIONS = Object.keys(DELIVERY_SORT_LABELS) as SortDirection[];

type DeliverySortControlProps = {
  value: SortDirection;
  onChange: (value: SortDirection) => void;
};

// Styled to match the other filter dropdowns on this page (a plain
// select-style box), rather than a segmented button group.
export function DeliverySortControl({ value, onChange }: DeliverySortControlProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        {DELIVERY_SORT_LABELS[value]}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {SORT_OPTIONS.map((option) => (
          <DropdownMenuItem key={option} onClick={() => onChange(option)}>
            {DELIVERY_SORT_LABELS[option]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
