"use client";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ALL_MEAL_TYPES, formatMealType } from "@/types/delivery";
import type { MealTypeFilter } from "@/types/delivery";

type MealTypeFilterDropdownProps = {
  value: MealTypeFilter;
  onChange: (value: MealTypeFilter) => void;
};

export function MealTypeFilterDropdown({ value, onChange }: MealTypeFilterDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="label-md flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-on-surface">
        {value === "ALL" ? "All Meals" : formatMealType(value)}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onChange("ALL")}>All Meals</DropdownMenuItem>
        {ALL_MEAL_TYPES.map((mealType) => (
          <DropdownMenuItem key={mealType} onClick={() => onChange(mealType)}>
            {formatMealType(mealType)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
