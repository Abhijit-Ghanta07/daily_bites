import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { MealPlan } from "@/types/meal-plan";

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

type MealPlanInfoCardProps = {
  plan: MealPlan;
};

// Surfaces the fields the edit form lets a vendor change (basePrice,
// isActive) but the rest of the details page never displays, plus when the
// plan was added — parity with what the overview list card already shows.
export function MealPlanInfoCard({ plan }: MealPlanInfoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Plan Details</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="label-sm text-on-surface-variant">Base Price</span>
          <span className="body-sm text-on-surface">
            {plan.basePrice != null ? `${formatCurrency(plan.basePrice)}/meal` : "Not set"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="label-sm text-on-surface-variant">Status</span>
          <span
            className={cn(
              "label-sm rounded-full px-2.5 py-1",
              plan.isActive
                ? "bg-primary-container/15 text-primary"
                : "bg-error-container text-on-error-container"
            )}
          >
            {plan.isActive ? "Active" : "Inactive"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="label-sm text-on-surface-variant">Added</span>
          <span className="body-sm text-on-surface">{formatDate(plan.createdAt)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
