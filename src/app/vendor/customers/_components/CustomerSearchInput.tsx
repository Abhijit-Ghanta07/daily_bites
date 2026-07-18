"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

type CustomerSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function CustomerSearchInput({
  value,
  onChange,
}: CustomerSearchInputProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search customers"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="pl-10"
      />
    </div>
  );
}
