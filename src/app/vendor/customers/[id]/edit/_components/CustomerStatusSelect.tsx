"use client";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CUSTOMER_STATUS_LABELS, CUSTOMER_STATUS_STYLES } from "@/lib/customer-display";
import { cn } from "@/lib/utils";
import type { CustomerStatus } from "@/types/customer";

// "Overdue" isn't a real backend status (it's derived from unpaid/overdue
// invoices), so it's intentionally not one of the selectable options here.
const STATUS_OPTIONS: CustomerStatus[] = ["ACTIVE", "PAUSED"];

type CustomerStatusSelectProps = {
  value: CustomerStatus;
  onChange: (value: CustomerStatus) => void;
};

export function CustomerStatusSelect({
  value,
  onChange,
}: CustomerStatusSelectProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Change status"
        className={cn(
          "label-sm flex items-center gap-1 rounded-full px-2.5 py-1",
          CUSTOMER_STATUS_STYLES[value]
        )}
      >
        {CUSTOMER_STATUS_LABELS[value]}
        <ChevronDown className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {STATUS_OPTIONS.map((status) => (
          <DropdownMenuItem key={status} onClick={() => onChange(status)}>
            {CUSTOMER_STATUS_LABELS[status]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
