import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMealType } from "@/types/delivery";
import type { ExtraMeal } from "@/types/extra-meal";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type DeliveryExtraMealCardProps = {
  extraMeals: ExtraMeal[];
};

// Only rendered by the page when the customer also has a guest/extra meal
// logged for this same day — a delivery with none simply has no such card.
export function DeliveryExtraMealCard({ extraMeals }: DeliveryExtraMealCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Guest / Extra Meal</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {extraMeals.map((meal, index) => (
          <div key={meal.id} className={index > 0 ? "border-t border-border pt-3" : undefined}>
            <div className="flex items-center justify-between gap-3">
              <p className="body-sm text-on-surface-variant">{formatMealType(meal.mealType)}</p>
              <span className="label-md text-on-surface">{formatCurrency(meal.price)}</span>
            </div>
            {meal.notes && (
              <p className="body-sm mt-1 text-on-surface-variant italic">{meal.notes}</p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
