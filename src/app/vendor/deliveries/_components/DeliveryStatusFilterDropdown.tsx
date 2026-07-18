"use client";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ALL_DELIVERY_STATUSES, formatDeliveryStatus } from "@/types/delivery";
import type { DeliveryStatusFilter } from "@/types/delivery";

type DeliveryStatusFilterDropdownProps = {
  value: DeliveryStatusFilter;
  onChange: (value: DeliveryStatusFilter) => void;
};

export function DeliveryStatusFilterDropdown({
  value,
  onChange,
}: DeliveryStatusFilterDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        {value === "ALL" ? "All Statuses" : formatDeliveryStatus(value)}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onChange("ALL")}>All Statuses</DropdownMenuItem>
        {ALL_DELIVERY_STATUSES.map((status) => (
          <DropdownMenuItem key={status} onClick={() => onChange(status)}>
            {formatDeliveryStatus(status)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
