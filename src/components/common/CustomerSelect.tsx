"use client";

import { ChevronDown } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getInitials } from "@/lib/customer-display";
import { CUSTOMERS } from "@/lib/mock-data/customers";
import type { Customer } from "@/types/customer";

type CustomerSelectProps = {
  customer: Customer;
  onChange: (customerId: string) => void;
};

export function CustomerSelect({ customer, onChange }: CustomerSelectProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="label-md flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
            {getInitials(customer.name)}
          </div>
          <p className="body-md text-on-surface">{customer.name}</p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Change customer"
            className="label-md flex shrink-0 items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-on-surface"
          >
            Change
            <ChevronDown className="size-4 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {CUSTOMERS.map((item) => (
              <DropdownMenuItem
                key={item.id}
                onClick={() => onChange(item.id)}
              >
                {item.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardContent>
    </Card>
  );
}
