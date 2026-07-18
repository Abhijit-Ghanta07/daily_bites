"use client";

import { useMemo, useState } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { getInitials } from "@/lib/customer-display";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

type CustomerComboboxProps = {
  customers: Customer[];
  value: number | "";
  onChange: (customerId: number) => void;
  loading?: boolean;
  placeholder?: string;
  id?: string;
};

export function CustomerCombobox({
  customers,
  value,
  onChange,
  loading,
  placeholder = "Select a customer",
  id,
}: CustomerComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = customers.find((customer) => customer.id === value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(q) ||
        (customer.email ?? "").toLowerCase().includes(q)
    );
  }, [customers, query]);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <PopoverTrigger
        id={id}
        disabled={loading}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-input bg-muted px-3.5 py-2.5 text-left text-base outline-none transition-colors focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 md:text-sm dark:bg-input/30"
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>
          {loading ? "Loading customers…" : selected ? selected.name : placeholder}
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-(--anchor-width) p-0">
        <div className="relative border-b border-border p-2">
          <Search className="pointer-events-none absolute left-4.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            type="search"
            placeholder="Search by name or email"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-10"
          />
        </div>
        <div className="max-h-64 overflow-y-auto p-1">
          {filtered.length === 0 ? (
            <p className="body-sm p-3 text-center text-on-surface-variant">No customers found.</p>
          ) : (
            filtered.map((customer) => (
              <button
                key={customer.id}
                type="button"
                onClick={() => {
                  onChange(customer.id);
                  setOpen(false);
                  setQuery("");
                }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left transition-colors hover:bg-accent"
              >
                <span className="label-md flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                  {getInitials(customer.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="body-sm block truncate text-on-surface">{customer.name}</span>
                  {(customer.email || customer.phone) && (
                    <span className="label-sm block truncate text-on-surface-variant">
                      {customer.email ?? customer.phone}
                    </span>
                  )}
                </span>
                {customer.id === value && <Check className="size-4 shrink-0 text-primary" />}
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
