import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "@/components/common/BarChart";

type CustomerActivityCardProps = {
  active: number;
  inactive: number;
  total: number;
};

// Active/paused is a status, not a generic identity — active wears the
// success token, paused a neutral gray, matching the status-color rule.
export function CustomerActivityCard({ active, inactive, total }: CustomerActivityCardProps) {
  const items = [
    { key: "active", label: "Active", value: active, colorClassName: "bg-success" },
    { key: "paused", label: "Paused", value: inactive, colorClassName: "bg-muted-foreground/50" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Activity</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <BarChart items={items} />
        <p className="label-sm text-on-surface-variant">{total} total customers</p>
      </CardContent>
    </Card>
  );
}
