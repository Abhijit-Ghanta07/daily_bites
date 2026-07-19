import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";
import { formatMealType } from "@/types/delivery";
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

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type MealPlanOverviewCardProps = {
  plan: MealPlan;
  stats: MealPlanStats | null;
};

export function MealPlanOverviewCard({ plan, stats }: MealPlanOverviewCardProps) {
  return (
    <Link href={ROUTES.VENDOR.MEAL_PLAN_DETAILS(String(plan.id))}>
      <Card className="transition-colors hover:bg-muted">
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="body-lg text-on-surface">{plan.name}</p>
                <span className="label-sm rounded-full bg-muted px-2 py-0.5 text-on-surface-variant">
                  {plan.mealType === null ? "Custom Plan" : formatMealType(plan.mealType)}
                </span>
                {!plan.isActive && (
                  <span className="label-sm rounded-full bg-error-container px-2 py-0.5 text-on-error-container">
                    Inactive
                  </span>
                )}
              </div>
              <p className="body-sm mt-1 text-on-surface-variant">{formatTime(plan.time)}</p>
            </div>
            <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground" />
          </div>

          {plan.menuItems.length > 0 && (
            <p className="body-sm truncate text-on-surface-variant">
              Menu: {plan.menuItems.join(", ")}
            </p>
          )}

          {plan.note && (
            <p className="body-sm truncate text-on-surface-variant italic">Note: {plan.note}</p>
          )}

          <div
            className={cn(
              "flex items-center justify-between gap-3 border-t border-border pt-2",
              !stats && "border-b-0"
            )}
          >
            <div className="flex flex-col">
              <span className="label-sm text-on-surface-variant">Base Price</span>
              <span className="body-sm text-on-surface">
                {plan.basePrice != null ? `${formatCurrency(plan.basePrice)}/meal` : "Not set"}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="label-sm text-on-surface-variant">Added</span>
              <span className="body-sm text-on-surface">{formatDate(plan.createdAt)}</span>
            </div>
          </div>

          {stats && (
            <div className="flex items-center justify-between gap-3 border-t border-border pt-2">
              <span className="body-sm text-on-surface-variant">
                {stats.subscriberCount} active subscriber{stats.subscriberCount === 1 ? "" : "s"}
              </span>
              {/* Mixes MONTHLY subscribers' real monthly share with PER_MEAL
                  subscribers' per-meal prices — an approximate figure, so it
                  intentionally doesn't claim a "/mo" unit. */}
              <span className="headline-sm text-on-surface">
                {formatCurrency(stats.revenue)}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
