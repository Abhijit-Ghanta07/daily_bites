"use client";

import { cn } from "@/lib/utils";
import {
  ANALYTICS_PERIODS,
  type AnalyticsPeriod,
} from "../_hooks/useAnalyticsFilters";

type AnalyticsPeriodFilterProps = {
  value: AnalyticsPeriod;
  onChange: (value: AnalyticsPeriod) => void;
};

export function AnalyticsPeriodFilter({
  value,
  onChange,
}: AnalyticsPeriodFilterProps) {
  return (
    <div className="flex gap-2">
      {ANALYTICS_PERIODS.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            value === option
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          {option === "Custom" ? "Custom Date" : option}
        </button>
      ))}
    </div>
  );
}
