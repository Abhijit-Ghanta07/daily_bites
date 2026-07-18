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
import { ROUTES } from "@/lib/routes";
import type { ExtraMeal } from "@/types/extra-meal";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type ExtraMealsSectionProps = {
  extraMeals: ExtraMeal[];
};

export function ExtraMealsSection({ extraMeals }: ExtraMealsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Guest / Extra Meals</CardTitle>
        <CardAction>
          <Link
            href={ROUTES.EXTRA_MEAL_ADD}
            className={buttonVariants({ size: "sm" })}
          >
            <Plus className="size-4" />
            Add Extra Meal
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {extraMeals.length === 0 ? (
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
                  {meal.mealType}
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
