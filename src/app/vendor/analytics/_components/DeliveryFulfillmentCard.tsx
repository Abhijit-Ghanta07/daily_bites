import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "@/components/common/BarChart";

type DeliveryFulfillmentCardProps = {
  delivered: number;
  inProgress: number;
  failed: number;
};

// Delivered/in-progress/failed is a status outcome, not generic identity —
// good wears success, still-moving wears the neutral primary hue, and
// cancelled/rejected wears the destructive (critical) token.
export function DeliveryFulfillmentCard({ delivered, inProgress, failed }: DeliveryFulfillmentCardProps) {
  const items = [
    { key: "delivered", label: "Delivered", value: delivered, colorClassName: "bg-success" },
    { key: "in-progress", label: "In Progress", value: inProgress, colorClassName: "bg-chart-1" },
    { key: "failed", label: "Failed", value: failed, colorClassName: "bg-destructive" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Delivery Fulfillment</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <BarChart items={items} />
        <p className="label-sm text-on-surface-variant">Failed = cancelled or rejected</p>
      </CardContent>
    </Card>
  );
}
