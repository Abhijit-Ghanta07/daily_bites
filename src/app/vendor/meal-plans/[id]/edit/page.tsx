"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { EditMealPlanForm } from "./_components/EditMealPlanForm";
import { useMealPlansQuery } from "./_query/edit-meal-plan-query";

export default function EditMealPlanPage() {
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
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Edit Meal Plan</h1>
        <p className="body-md text-on-surface-variant">
          Update the delivery time, note, and menu
        </p>
      </div>

      <EditMealPlanForm plan={plan} />
    </div>
  );
}
