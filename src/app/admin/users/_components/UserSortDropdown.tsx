"use client";

import { ArrowUpDown, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { USER_SORT_LABELS, type UserSortOption } from "../_hooks/useUserListFilters";

type UserSortDropdownProps = {
  value: UserSortOption;
  onChange: (value: UserSortOption) => void;
};

const SORT_OPTIONS = Object.keys(USER_SORT_LABELS) as UserSortOption[];

export function UserSortDropdown({ value, onChange }: UserSortDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        <ArrowUpDown className="size-4 text-muted-foreground" />
        {USER_SORT_LABELS[value]}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {SORT_OPTIONS.map((option) => (
          <DropdownMenuItem key={option} onClick={() => onChange(option)}>
            {USER_SORT_LABELS[option]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
