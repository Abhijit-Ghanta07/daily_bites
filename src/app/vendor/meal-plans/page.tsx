"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { MealPlanHeader } from "./_components/MealPlanHeader";
import { MealPlanOverviewList } from "./_components/MealPlanOverviewList";
import { useMealPlansQuery } from "./_query/meal-plans-query";

export default function MealPlansPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query);
  const { data: mealPlans, isLoading: loading, error } = useMealPlansQuery(debouncedQuery.trim() || undefined);

  return (
    <div className="flex flex-col p-4">
      {/* Header and search stay pinned to the top of the scroll area; only
          the list scrolls underneath. */}
      <div className="sticky top-0 z-10 flex flex-col gap-5 bg-background pb-5">
        <MealPlanHeader />

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search meal plans by name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="pb-4">
        {loading && (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-20 w-full rounded-lg" />
            ))}
          </div>
        )}

        {error && (
          <p className="body-sm rounded-lg bg-error-container p-4 text-on-error-container">
            {error.message}
          </p>
        )}

        {mealPlans &&
          (query && mealPlans.length === 0 ? (
            <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
              No meal plans match your search.
            </p>
          ) : (
            <MealPlanOverviewList mealPlans={mealPlans} />
          ))}
      </div>
    </div>
  );
}
