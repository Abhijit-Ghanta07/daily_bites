import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type MealTypeSummaryCardsProps = {
  subscriberCount: number;
  monthlyRevenue: number;
};

export function MealTypeSummaryCards({
  subscriberCount,
  monthlyRevenue,
}: MealTypeSummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card>
        <CardHeader>
          <CardTitle className="label-md text-on-surface-variant">
            Subscribers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className="headline-sm text-on-surface">
            {subscriberCount}
          </span>
        </CardContent>
      </Card>

      <Card className="border-secondary-container bg-secondary-container/25">
        <CardHeader>
          <CardTitle className="label-md text-on-secondary-container">
            Monthly Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className="headline-sm text-on-surface">
            {formatCurrency(monthlyRevenue)}
          </span>
        </CardContent>
      </Card>
    </div>
  );
}
