import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { getMealContribution } from "@/lib/customer-pricing";
import { asMealType } from "@/lib/meal-plan-utils";
import { CUSTOMERS } from "@/lib/mock-data/customers";
import { ROUTES } from "@/lib/routes";
import type { MealPlan } from "@/types/meal-plan";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

type MealPlanOverviewCardProps = {
  plan: MealPlan;
};

export function MealPlanOverviewCard({ plan }: MealPlanOverviewCardProps) {
  const mealType = asMealType(plan.name);

  const subscriberCount = mealType
    ? CUSTOMERS.filter(
        (customer) =>
          customer.mealTypes.find((meal) => meal.type === mealType)
            ?.status === "Active"
      ).length
    : null;

  const monthlyRevenue = mealType
    ? CUSTOMERS.reduce(
        (sum, customer) => sum + getMealContribution(customer, mealType),
        0
      )
    : null;

  return (
    <Link href={ROUTES.MEAL_PLAN_DETAILS(plan.id)}>
      <Card className="transition-colors hover:bg-muted">
        <CardContent className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="body-lg text-on-surface">{plan.name}</p>
            <p className="label-sm mt-2 text-on-surface-variant">
              {formatTime(plan.time)}
              {subscriberCount !== null &&
                ` • ${subscriberCount} active subscriber${subscriberCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {monthlyRevenue !== null && (
              <span className="headline-sm text-on-surface">
                {formatCurrency(monthlyRevenue)}
              </span>
            )}
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
