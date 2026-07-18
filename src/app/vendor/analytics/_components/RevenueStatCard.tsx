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

// `month` strings come from the backend as "YYYY-MM".
function formatTrendMonth(month: string) {
  const [year, monthIndex] = month.split("-").map(Number);
  if (!year || !monthIndex) return month;
  return new Date(year, monthIndex - 1, 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

type RevenueStatCardProps = {
  revenue: number;
  delta: number | null;
  trend: number[];
  trendMonths?: string[];
};

export function RevenueStatCard({
  revenue,
  delta,
  trend,
  trendMonths = [],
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
                  ? "bg-success-container text-on-success-container"
                  : "bg-error-container text-on-error-container"
              )}
            >
              {delta >= 0 ? "+" : ""}
              {delta.toFixed(1)}%
            </span>
          )}
        </div>
        <Sparkline points={trend} />
        {trendMonths.length > 1 && (
          <div className="flex justify-between">
            <span className="label-sm text-on-surface-variant">
              {formatTrendMonth(trendMonths[0])}
            </span>
            <span className="label-sm text-on-surface-variant">
              {formatTrendMonth(trendMonths[trendMonths.length - 1])}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
