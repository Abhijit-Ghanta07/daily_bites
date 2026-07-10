"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  MEAL_TYPE_FILTERS,
  type MealTypeFilter,
} from "../_hooks/useDeliveryFilters";

type DeliveryFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  mealType: MealTypeFilter;
  onMealTypeChange: (value: MealTypeFilter) => void;
};

export function DeliveryFilters({
  query,
  onQueryChange,
  mealType,
  onMealTypeChange,
}: DeliveryFiltersProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search deliveries"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto">
        {MEAL_TYPE_FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onMealTypeChange(option)}
            className={cn(
              "label-sm shrink-0 rounded-full border px-3 py-1.5 transition-colors",
              mealType === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-on-surface-variant"
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
