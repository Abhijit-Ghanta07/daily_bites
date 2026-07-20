"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { ApiError } from "@/services/interceptor";
import { MEAL_TYPE_BADGE_STYLES, formatMealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import { useDeleteMealPlanMutation } from "../_query/meal-plan-details-query";

function formatTime(time: string | null) {
  if (!time) return null;
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

type MealPlanDetailsHeaderProps = {
  plan: MealPlan;
};

export function MealPlanDetailsHeader({ plan }: MealPlanDetailsHeaderProps) {
  const router = useRouter();
  const deleteMealPlanMutation = useDeleteMealPlanMutation();

  const time = formatTime(plan.time);
  const mealTypeLabel = plan.mealType !== null ? formatMealType(plan.mealType) : "Custom Plan";
  const subtitle = time ? `Delivered at ${time}` : "No fixed delivery time";

  async function handleDelete() {
    if (typeof window !== "undefined") {
      const confirmed = window.confirm(`Delete "${plan.name}"? This cannot be undone.`);
      if (!confirmed) return;
    }

    try {
      await deleteMealPlanMutation.mutateAsync(plan.id);
      router.push(ROUTES.VENDOR.MEAL_PLANS);
    } catch {
      // error state is surfaced via deleteMealPlanMutation.error below
    }
  }

  const isDeleting = deleteMealPlanMutation.isPending;
  const error = deleteMealPlanMutation.error
    ? deleteMealPlanMutation.error instanceof ApiError
      ? deleteMealPlanMutation.error.message
      : "Failed to delete meal plan"
    : null;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="headline-lg-mobile text-on-surface">{plan.name}</h1>
            <span
              className={cn(
                "label-sm rounded-full px-2.5 py-1",
                plan.mealType !== null
                  ? MEAL_TYPE_BADGE_STYLES[plan.mealType]
                  : "bg-muted text-on-surface-variant"
              )}
            >
              {mealTypeLabel}
            </span>
            {!plan.isActive && (
              <span className="label-sm rounded-full bg-error-container px-2.5 py-1 text-on-error-container">
                Inactive
              </span>
            )}
          </div>
          <p className="body-md text-on-surface-variant">{subtitle}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={ROUTES.VENDOR.MEAL_PLAN_EDIT(String(plan.id))}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Edit
          </Link>
          {plan.mealType === null && (
            <Button
              variant="destructive"
              size="sm"
              loading={isDeleting}
              onClick={handleDelete}
            >
              Delete
            </Button>
          )}
        </div>
      </div>

      {error && <p className="body-sm text-destructive">{error}</p>}
    </div>
  );
}
