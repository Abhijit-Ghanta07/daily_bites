import type { Customer } from "@/types/customer";

type CustomerSummaryProps = {
  customers: Customer[];
};

export function CustomerSummary({ customers }: CustomerSummaryProps) {
  const summary = [
    { label: "Total", value: customers.length },
    {
      label: "Active",
      value: customers.filter((customer) => customer.status === "Active")
        .length,
    },
    {
      label: "Paused",
      value: customers.filter((customer) => customer.status === "Paused")
        .length,
    },
    {
      label: "Overdue",
      value: customers.filter((customer) => customer.status === "Overdue")
        .length,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 text-center">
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
