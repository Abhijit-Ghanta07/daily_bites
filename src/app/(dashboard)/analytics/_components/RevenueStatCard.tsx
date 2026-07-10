import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Sparkline } from "./Sparkline";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type RevenueStatCardProps = {
  revenue: number;
  delta: number | null;
  trend: number[];
};

export function RevenueStatCard({
  revenue,
  delta,
  trend,
}: RevenueStatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="label-md text-on-surface-variant">
          Revenue
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-end justify-between gap-2">
          <span className="headline-lg-mobile text-on-surface">
            {formatCurrency(revenue)}
          </span>
          {delta !== null && (
            <span
              className={cn(
                "label-sm rounded-full px-2 py-0.5",
                delta >= 0
                  ? "bg-primary-container/15 text-primary"
                  : "bg-error-container text-on-error-container"
              )}
            >
              {delta >= 0 ? "+" : ""}
              {delta.toFixed(1)}%
            </span>
          )}
        </div>
        <Sparkline points={trend} />
      </CardContent>
    </Card>
  );
}
