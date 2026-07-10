import Link from "next/link";

import { QUICK_ACTIONS } from "@/lib/mock-data/dashboard";

export function QuickActions() {
  return (
    <div>
      <h2 className="label-md mb-2 text-on-surface-variant">
        Quick Actions
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center"
            >
              <Icon className="size-5 text-primary" />
              <span className="body-sm text-on-surface">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
