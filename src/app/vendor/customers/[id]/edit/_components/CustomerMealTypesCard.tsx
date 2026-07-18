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
import type { CustomerMealTypeSelection } from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type CustomerMealTypesCardProps = {
  customerId: string;
  mealTypes: CustomerMealTypeSelection[];
  onMealTypesChange: (mealTypes: CustomerMealTypeSelection[]) => void;
  pricingMethod: PricingMethod;
  onPricingMethodChange: (method: PricingMethod) => void;
  combinedMonthlyPrice: number;
  onCombinedMonthlyPriceChange: (price: number) => void;
  suggestedPrices?: Partial<Record<MealType, number>>;
};

export function CustomerMealTypesCard({
  customerId,
  mealTypes,
  onMealTypesChange,
  pricingMethod,
  onPricingMethodChange,
  combinedMonthlyPrice,
  onCombinedMonthlyPriceChange,
  suggestedPrices,
}: CustomerMealTypesCardProps) {
  const total = getCustomerMonthlyTotal({
    mealTypes,
    pricingMethod,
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
          pricingMethod={pricingMethod}
          onPricingMethodChange={onPricingMethodChange}
          combinedMonthlyPrice={combinedMonthlyPrice}
          onCombinedMonthlyPriceChange={onCombinedMonthlyPriceChange}
          suggestedPrices={suggestedPrices}
        />

        <Link
          href={`${ROUTES.VENDOR.EXTRA_MEAL_ADD}?customerId=${customerId}`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <Plus className="size-4" />
          Add Extra Meal
        </Link>
      </CardContent>
    </Card>
  );
}
