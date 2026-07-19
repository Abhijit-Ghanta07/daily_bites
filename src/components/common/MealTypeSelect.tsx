"use client";

import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ALL_MEAL_TYPES, formatMealType } from "@/types/delivery";
import type { MealType } from "@/types/delivery";

type MealTypeSelectProps = {
  value: MealType;
  onChange: (value: MealType) => void;
  id?: string;
};

// A plain required meal-type select, styled like the app's other select-box
// dropdowns (bordered rectangle + chevron) — unlike MealTypeSelector's
// 3-way pill toggle, or MealTypeFilterDropdown's optional "All Meals" state.
export function MealTypeSelect({ value, onChange, id }: MealTypeSelectProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id={id}
        className="flex h-11 w-full items-center justify-between gap-1 rounded-lg border border-input bg-muted px-3.5 text-base text-on-surface transition-colors focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
      >
        {formatMealType(value)}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {ALL_MEAL_TYPES.map((type) => (
          <DropdownMenuItem key={type} onClick={() => onChange(type)}>
            {formatMealType(type)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
