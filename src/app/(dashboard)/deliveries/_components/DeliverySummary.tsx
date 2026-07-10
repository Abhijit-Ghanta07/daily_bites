import { DELIVERIES } from "@/lib/mock-data/deliveries";

const SUMMARY = [
  { label: "Total", value: DELIVERIES.length },
  {
    label: "Delivered",
    value: DELIVERIES.filter((delivery) => delivery.status === "Delivered")
      .length,
  },
  {
    label: "Out for Delivery",
    value: DELIVERIES.filter(
      (delivery) => delivery.status === "Out for Delivery"
    ).length,
  },
  {
    label: "Scheduled",
    value: DELIVERIES.filter((delivery) => delivery.status === "Scheduled")
      .length,
  },
];

export function DeliverySummary() {
  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      {SUMMARY.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-border bg-card py-3"
        >
          <p className="headline-sm text-on-surface">{item.value}</p>
          <p className="label-sm leading-tight text-on-surface-variant">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
