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

  const total =
    subscription.pricingMethod === "MONTHLY"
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
          <span className="headline-sm text-on-surface">{formatCurrency(total)}/mo</span>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {subscription.meals.map((meal) => (
          <div key={meal.id} className="flex items-center justify-between">
            <span className="body-sm text-on-surface">{formatMealType(meal.mealType)}</span>
            <span className="body-sm text-on-surface-variant">
              {formatCurrency(meal.price ?? meal.mealPlan.basePrice ?? 0)}/mo
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
