import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

type CustomerSummaryProps = {
  customers: Customer[];
  // null hides the tile entirely (staff can't read invoices, so an overdue
  // count can't be derived for them).
  overdueCount: number | null;
};

export function CustomerSummary({ customers, overdueCount }: CustomerSummaryProps) {
  const summary = [
    { label: "Total", value: customers.length },
    {
      label: "Active",
      value: customers.filter((customer) => customer.status === "ACTIVE")
        .length,
    },
    {
      label: "Paused",
      value: customers.filter((customer) => customer.status === "PAUSED")
        .length,
    },
    ...(overdueCount !== null ? [{ label: "Overdue", value: overdueCount }] : []),
  ];

  return (
    <div
      className={cn(
        "grid gap-2 text-center",
        summary.length === 4 ? "grid-cols-4" : "grid-cols-3"
      )}
    >
      {summary.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-border bg-card py-3"
        >
          <p className="headline-sm text-on-surface">{item.value}</p>
          <p className="label-sm text-on-surface-variant">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
