"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { MealPlanDetailsHeader } from "./_components/MealPlanDetailsHeader";
import { MealPlanInfoCard } from "./_components/MealPlanInfoCard";
import { MealPlanMenuCard } from "./_components/MealPlanMenuCard";
import { MealTypeSubscriberList } from "./_components/MealTypeSubscriberList";
import { MealTypeSummaryCards } from "./_components/MealTypeSummaryCards";
import { useMealPlansQuery } from "./_query/meal-plan-details-query";

export default function MealPlanDetailsPage() {
  const params = useParams<{ id: string }>();
  const { data: mealPlans, isLoading: loading, error } = useMealPlansQuery();

  const plan = mealPlans?.find((item) => item.id === Number(params.id));

  if (loading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">Loading meal plan…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm rounded-lg bg-error-container p-4 text-on-error-container">
          {error.message}
        </p>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">Meal plan not found.</p>
        <Link href={ROUTES.VENDOR.MEAL_PLANS} className="label-md text-primary underline">
          Back to Meal Plans
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <MealPlanDetailsHeader plan={plan} />
      <MealPlanInfoCard plan={plan} />
      <MealPlanMenuCard plan={plan} />
      <MealTypeSummaryCards plan={plan} />
      <MealTypeSubscriberList plan={plan} />
    </div>
  );
}
