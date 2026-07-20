import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MealPlan } from "@/types/meal-plan";

function formatTime(time: string | null) {
  if (!time) return null;
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

type DeliveryMealPlanCardProps = {
  plan: MealPlan;
};

// The meal plan matching this delivery's meal type — same plan shown on the
// meal plan details page, so the vendor can see exactly what's in the meal
// without leaving this page.
export function DeliveryMealPlanCard({ plan }: DeliveryMealPlanCardProps) {
  const time = formatTime(plan.time);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{plan.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="body-sm text-on-surface-variant">
          {time ? `Delivered at ${time}` : "No fixed delivery time"}
        </p>

        {plan.note && <p className="body-sm text-on-surface-variant">{plan.note}</p>}

        {plan.menuItems.length === 0 ? (
          <p className="body-sm text-on-surface-variant">No menu items added yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {plan.menuItems.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="label-sm rounded-full bg-muted px-3 py-1.5 text-on-surface-variant"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
