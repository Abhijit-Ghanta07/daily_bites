import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatMealType } from "@/types/delivery";
import type { Subscription } from "@/types/subscription";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time: string | null) {
  if (!time) return null;
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

type CustomerPlanCardProps = {
  subscription: Subscription | null | undefined;
  loading?: boolean;
};

export function CustomerPlanCard({ subscription, loading }: CustomerPlanCardProps) {
  if (loading || !subscription || subscription.meals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Meal Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="body-sm text-on-surface-variant">
            {loading ? "Loading…" : "No active meal plan."}
          </p>
        </CardContent>
      </Card>
    );
  }

  // MONTHLY is a real flat monthly rate. PER_MEAL prices are billed as
  // unitPrice × actual delivered count, so summing them only adds up to "one
  // of each active meal" — a per-day figure, not a knowable monthly total.
  const isMonthly = subscription.pricingMethod === "MONTHLY";
  const total = isMonthly
    ? subscription.monthlyRate ?? 0
    : subscription.meals.reduce(
        (sum, meal) => sum + (meal.price ?? meal.mealPlan.basePrice ?? 0),
        0
      );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meal Plan</CardTitle>
        <CardAction>
          <span className="headline-sm text-on-surface">
            {formatCurrency(total)}/{isMonthly ? "mo" : "day"}
          </span>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="label-sm text-on-surface-variant">Starting</span>
          <span className="body-sm text-on-surface">{formatDate(subscription.startDate)}</span>
        </div>

        {subscription.meals.map((meal) => {
          const time = formatTime(meal.mealPlan.time);

          return (
            <div key={meal.id} className="flex flex-col gap-1 rounded-lg border border-border p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="body-md text-on-surface">{formatMealType(meal.mealType)}</span>
                {/* A flat monthly rate covers every meal together — showing a
                    per-meal price here would just be the plan's base price,
                    not what the customer actually pays for that meal. */}
                {subscription.pricingMethod === "PER_MEAL" && (
                  <span className="body-sm text-on-surface-variant">
                    {formatCurrency(meal.price ?? meal.mealPlan.basePrice ?? 0)}/meal
                  </span>
                )}
              </div>

              {time && (
                <p className="body-sm text-on-surface-variant">Delivered at {time}</p>
              )}

              {meal.mealPlan.menuItems.length > 0 && (
                <p className="body-sm text-on-surface-variant">
                  Menu: {meal.mealPlan.menuItems.join(", ")}
                </p>
              )}

              {meal.mealPlan.note && (
                <p className="body-sm text-on-surface-variant italic">
                  Note: {meal.mealPlan.note}
                </p>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
