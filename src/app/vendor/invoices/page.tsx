"use client";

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
    <div className="flex h-full flex-col p-4">
      {/* Header, period/status filters and summary stay pinned; only the list below scrolls. */}
      <div className="flex flex-col gap-5 pb-5">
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

      <div className="min-h-0 flex-1 overflow-y-auto pb-4">
        {error ? (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-destructive">
            {error.message}
          </p>
        ) : loading ? (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
            Loading invoices…
          </p>
        ) : (
          <InvoiceList invoices={filteredInvoices} />
        )}
      </div>
    </div>
  );
}
