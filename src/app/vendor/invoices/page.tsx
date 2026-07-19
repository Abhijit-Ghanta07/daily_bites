"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { InvoiceHeader } from "./_components/InvoiceHeader";
import { InvoiceList } from "./_components/InvoiceList";
import { InvoiceListHeader } from "./_components/InvoiceListHeader";
import { InvoicePeriodFilter } from "./_components/InvoicePeriodFilter";
import { InvoiceSearchInput } from "./_components/InvoiceSearchInput";
import { InvoiceSortDropdown } from "./_components/InvoiceSortDropdown";
import { InvoiceStatusFilter } from "./_components/InvoiceStatusFilter";
import { InvoiceSummaryCards } from "./_components/InvoiceSummaryCards";
import { useInvoiceFilters } from "./_hooks/useInvoiceFilters";

export default function InvoicesPage() {
  const {
    query,
    setQuery,
    period,
    setPeriod,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    filteredInvoices,
    summary,
    loading,
    error,
  } = useInvoiceFilters();

  return (
    <div className="flex flex-col p-4">
      {/* Header, period/status filters and summary stay pinned to the top of
          the scroll area; only the list scrolls underneath. */}
      <div className="sticky top-0 z-10 flex flex-col gap-5 bg-background pb-5">
        <div className="flex items-start justify-between gap-3">
          <InvoiceHeader />
          <InvoicePeriodFilter value={period} onChange={setPeriod} />
        </div>

        <InvoiceSummaryCards
          unpaid={summary.unpaid}
          collected={summary.collected}
        />

        <InvoiceListHeader />
        <InvoiceStatusFilter value={statusFilter} onChange={setStatusFilter} />
        <div className="flex gap-2">
          <InvoiceSearchInput value={query} onChange={setQuery} />
          <InvoiceSortDropdown value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      <div className="pb-4">
        {error ? (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-destructive">
            {error.message}
          </p>
        ) : loading ? (
          <div className="rounded-lg border border-border bg-card">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3 border-b border-border p-4 last:border-b-0"
              >
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-36" />
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-5 w-14 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <InvoiceList invoices={filteredInvoices} />
        )}
      </div>
    </div>
  );
}
