"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRole } from "@/hooks/useRole";
import { ROUTES } from "@/lib/routes";
import { formatMealType } from "@/types/delivery";
import { useExtraMealsQuery } from "../_query/deliveries-query";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type ExtraMealsSectionProps = {
  date: string;
};

export function ExtraMealsSection({ date }: ExtraMealsSectionProps) {
  const role = useRole();
  const { data: extraMeals, isLoading: loading, error } = useExtraMealsQuery(date);

  // Staff see the day's extra meals but can't add them (vendor/admin action).
  const canAdd = role === "ADMIN" || role === "VENDOR";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Guest / Extra Meals</CardTitle>
        {canAdd && (
          <CardAction>
            <Link
              href={ROUTES.VENDOR.EXTRA_MEAL_ADD}
              className={buttonVariants({ size: "sm" })}
            >
              <Plus className="size-4" />
              Add Extra Meal
            </Link>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {loading ? (
          <p className="body-sm text-on-surface-variant">
            Loading extra meals...
          </p>
        ) : error ? (
          <p className="body-sm text-destructive">
            Failed to load extra meals.
          </p>
        ) : !extraMeals || extraMeals.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No extra meals added today.
          </p>
        ) : (
          extraMeals.map((meal) => (
            <div
              key={meal.id}
              className="flex items-center justify-between gap-3"
            >
              <div>
                <p className="body-md text-on-surface">
                  {meal.customerName}
                </p>
                <p className="body-sm text-on-surface-variant">
                  {formatMealType(meal.mealType)}
                </p>
              </div>
              <span className="label-md text-on-surface">
                {formatCurrency(meal.price)}
              </span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
