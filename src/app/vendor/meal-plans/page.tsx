"use client";

import { MealPlanHeader } from "./_components/MealPlanHeader";
import { MealPlanOverviewList } from "./_components/MealPlanOverviewList";
import { useMealPlansQuery } from "./_query/meal-plans-query";

export default function MealPlansPage() {
  const { data: mealPlans, isLoading: loading, error } = useMealPlansQuery();

  return (
    <div className="flex flex-col gap-5 p-4">
      <MealPlanHeader />

      {loading && (
        <p className="body-sm text-on-surface-variant">Loading meal plans…</p>
      )}

      {error && (
        <p className="body-sm rounded-lg bg-error-container p-4 text-on-error-container">
          {error.message}
        </p>
      )}

      {mealPlans && <MealPlanOverviewList mealPlans={mealPlans} />}
    </div>
  );
}
