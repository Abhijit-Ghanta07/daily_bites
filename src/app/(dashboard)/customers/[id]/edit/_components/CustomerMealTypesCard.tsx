import Link from "next/link";
import { Plus } from "lucide-react";

import { MealTypePricingEditor } from "@/components/common/MealTypePricingEditor";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCustomerMonthlyTotal } from "@/lib/customer-pricing";
import { ROUTES } from "@/lib/routes";
import type { CustomerMealType, CustomerPricingMode } from "@/types/customer";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type CustomerMealTypesCardProps = {
  customerId: string;
  mealTypes: CustomerMealType[];
  onMealTypesChange: (mealTypes: CustomerMealType[]) => void;
  pricingMode: CustomerPricingMode;
  onPricingModeChange: (mode: CustomerPricingMode) => void;
  combinedMonthlyPrice: number;
  onCombinedMonthlyPriceChange: (price: number) => void;
};

export function CustomerMealTypesCard({
  customerId,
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
      <CardContent className="flex flex-col gap-4">
        <MealTypePricingEditor
          mealTypes={mealTypes}
          onMealTypesChange={onMealTypesChange}
          pricingMode={pricingMode}
          onPricingModeChange={onPricingModeChange}
          combinedMonthlyPrice={combinedMonthlyPrice}
          onCombinedMonthlyPriceChange={onCombinedMonthlyPriceChange}
        />

        <Link
          href={`${ROUTES.EXTRA_MEAL_ADD}?customerId=${customerId}`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <Plus className="size-4" />
          Add Extra Meal
        </Link>
      </CardContent>
    </Card>
  );
}
