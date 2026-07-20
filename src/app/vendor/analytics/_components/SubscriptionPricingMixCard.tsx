import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "@/components/common/BarChart";

type SubscriptionPricingMixCardProps = {
  perMeal: number;
  monthly: number;
};

export function SubscriptionPricingMixCard({ perMeal, monthly }: SubscriptionPricingMixCardProps) {
  const items = [
    { key: "per-meal", label: "Per Meal", value: perMeal, colorClassName: "bg-chart-1" },
    { key: "monthly", label: "Monthly", value: monthly, colorClassName: "bg-chart-2" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Plans by Pricing</CardTitle>
      </CardHeader>
      <CardContent>
        <BarChart items={items} />
      </CardContent>
    </Card>
  );
}
