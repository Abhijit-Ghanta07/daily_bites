import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type CustomerActivityCardProps = {
  active: number;
  inactive: number;
  total: number;
};

export function CustomerActivityCard({
  active,
  inactive,
  total,
}: CustomerActivityCardProps) {
  const activePercent = total > 0 ? (active / total) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Activity</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex h-6 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary"
            style={{ width: `${activePercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="body-sm text-on-surface-variant">Active</span>
            <span className="label-md text-on-surface">{active}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-muted-foreground" />
            <span className="body-sm text-on-surface-variant">Inactive</span>
            <span className="label-md text-on-surface">{inactive}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
