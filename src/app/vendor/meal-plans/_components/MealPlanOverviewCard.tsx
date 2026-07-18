import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ROUTES } from "@/lib/routes";
import type { MealPlan } from "@/types/meal-plan";
import type { MealPlanStats } from "./MealPlanOverviewList";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatTime(time: string | null) {
  if (!time) return "No fixed time";
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

type MealPlanOverviewCardProps = {
  plan: MealPlan;
  stats: MealPlanStats | null;
};

export function MealPlanOverviewCard({ plan, stats }: MealPlanOverviewCardProps) {
  return (
    <Link href={ROUTES.VENDOR.MEAL_PLAN_DETAILS(String(plan.id))}>
      <Card className="transition-colors hover:bg-muted">
        <CardContent className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="body-lg text-on-surface">{plan.name}</p>
            <p className="label-sm mt-2 text-on-surface-variant">
              {formatTime(plan.time)}
              {plan.mealType === null
                ? " • Custom plan"
                : stats &&
                  ` • ${stats.subscriberCount} active subscriber${stats.subscriberCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {stats && (
              <span className="headline-sm text-on-surface">
                {formatCurrency(stats.monthlyRevenue)}
              </span>
            )}
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
