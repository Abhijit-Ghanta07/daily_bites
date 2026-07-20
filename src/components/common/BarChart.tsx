import { cn } from "@/lib/utils";

export type BarChartItem = {
  key: string;
  label: string;
  value: number;
  // A Tailwind background color class (e.g. "bg-chart-1", "bg-success",
  // "bg-destructive") — the bar's fill carries identity/status, never the
  // label text (see dataviz mark specs: text stays in text tokens).
  colorClassName: string;
};

type BarChartProps = {
  items: BarChartItem[];
  valueFormatter?: (value: number) => string;
};

// A horizontal bar chart for magnitude comparisons across a handful of
// categories (≤6). Every bar carries its own direct label, so identity never
// depends on color alone and no separate legend box is needed.
export function BarChart({ items, valueFormatter = (value) => String(value) }: BarChartProps) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const percent = Math.max((item.value / max) * 100, item.value > 0 ? 3 : 0);
        return (
          <div key={item.key} className="flex items-center gap-3">
            <span className="body-sm w-24 shrink-0 truncate text-on-surface-variant">
              {item.label}
            </span>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-[width]", item.colorClassName)}
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="label-sm w-14 shrink-0 text-right text-on-surface">
              {valueFormatter(item.value)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
