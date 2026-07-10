import { MealTypePricingEditor } from "@/components/common/MealTypePricingEditor";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCustomerMonthlyTotal } from "@/lib/customer-pricing";
import type { CustomerMealType, CustomerPricingMode } from "@/types/customer";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type CustomerMealTypesCardProps = {
  mealTypes: CustomerMealType[];
  onMealTypesChange: (mealTypes: CustomerMealType[]) => void;
  pricingMode: CustomerPricingMode;
  onPricingModeChange: (mode: CustomerPricingMode) => void;
  combinedMonthlyPrice: number;
  onCombinedMonthlyPriceChange: (price: number) => void;
};

export function CustomerMealTypesCard({
  mealTypes,
  onMealTypesChange,
  pricingMode,
  onPricingModeChange,
  combinedMonthlyPrice,
  onCombinedMonthlyPriceChange,
}: CustomerMealTypesCardProps) {
  const total = getCustomerMonthlyTotal({
    mealTypes,
    pricingMode,
    combinedMonthlyPrice,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meal Plan</CardTitle>
        <CardAction>
          <span className="headline-sm text-on-surface">
            {formatCurrency(total)}/mo
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <MealTypePricingEditor
          mealTypes={mealTypes}
          onMealTypesChange={onMealTypesChange}
          pricingMode={pricingMode}
          onPricingModeChange={onPricingModeChange}
          combinedMonthlyPrice={combinedMonthlyPrice}
          onCombinedMonthlyPriceChange={onCombinedMonthlyPriceChange}
        />
      </CardContent>
    </Card>
  );
}
