import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AnalyticsStatCardProps = {
  label: string;
  value: string;
  // Signed delta pill (e.g. revenue vs last month) — direction alone decides
  // color, since a rise/fall isn't inherently good/bad for every stat.
  delta?: number | null;
  // A status-flavored subtext (e.g. "₹500 overdue") for stats where part of
  // the number needs a critical callout rather than a plain delta.
  flag?: { text: string; tone: "critical" | "neutral" } | null;
};

export function AnalyticsStatCard({ label, value, delta, flag }: AnalyticsStatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="label-md text-on-surface-variant">{label}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-1.5">
        <div className="flex items-end justify-between gap-2">
          <span className="headline-sm text-on-surface">{value}</span>
          {delta !== null && delta !== undefined && (
            <span
              className={cn(
                "label-sm shrink-0 rounded-full px-2 py-0.5",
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
        {flag && (
          <span
            className={cn(
              "label-sm",
              flag.tone === "critical" ? "text-destructive" : "text-on-surface-variant"
            )}
          >
            {flag.text}
          </span>
        )}
      </CardContent>
    </Card>
  );
}
