import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { getMealContribution } from "@/lib/customer-pricing";
import { CUSTOMERS } from "@/lib/mock-data/customers";
import { ROUTES } from "@/lib/routes";
import type { MealType } from "@/types/delivery";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type MealTypeOverviewCardProps = {
  type: MealType;
};

export function MealTypeOverviewCard({ type }: MealTypeOverviewCardProps) {
  const subscriberCount = CUSTOMERS.filter(
    (customer) =>
      customer.mealTypes.find((meal) => meal.type === type)?.status ===
      "Active"
  ).length;

  const monthlyRevenue = CUSTOMERS.reduce(
    (sum, customer) => sum + getMealContribution(customer, type),
    0
  );

  return (
    <Link href={ROUTES.MEAL_PLAN_DETAILS(type)}>
      <Card className="transition-colors hover:bg-muted">
        <CardContent className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="body-lg text-on-surface">{type}</p>
            <p className="label-sm mt-2 text-on-surface-variant">
              {subscriberCount} active subscriber
              {subscriberCount === 1 ? "" : "s"}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="headline-sm text-on-surface">
              {formatCurrency(monthlyRevenue)}
            </span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
