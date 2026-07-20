import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "@/components/common/BarChart";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type RevenueSplitCardProps = {
  subscription: number;
  extras: number;
};

export function RevenueSplitCard({ subscription, extras }: RevenueSplitCardProps) {
  const items = [
    { key: "subscription", label: "Subscriptions", value: subscription, colorClassName: "bg-chart-1" },
    { key: "extras", label: "Extra Meals", value: extras, colorClassName: "bg-chart-2" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Source</CardTitle>
      </CardHeader>
      <CardContent>
        <BarChart items={items} valueFormatter={formatCurrency} />
      </CardContent>
    </Card>
  );
}
