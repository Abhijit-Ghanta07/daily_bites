"use client";

import { ChevronDown, Search } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

type MonthOption = { value: string; label: string };

type DeliveryHistoryFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  date: string;
  onDateChange: (value: string) => void;
  month: string;
  onMonthChange: (value: string) => void;
  monthOptions: MonthOption[];
};

export function DeliveryHistoryFilters({
  query,
  onQueryChange,
  date,
  onDateChange,
  month,
  onMonthChange,
  monthOptions,
}: DeliveryHistoryFiltersProps) {
  const monthLabel =
    monthOptions.find((option) => option.value === month)?.label ??
    "All Months";

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by customer"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex gap-2">
        <Input
          type="date"
          value={date}
          onChange={(event) => onDateChange(event.target.value)}
          className="flex-1"
        />

        <DropdownMenu>
          <DropdownMenuTrigger className="label-md flex flex-1 items-center justify-between gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
            {monthLabel}
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {monthOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => onMonthChange(option.value)}
              >
                {option.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
