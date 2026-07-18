"use client";

import { InvoiceHeader } from "./_components/InvoiceHeader";
import { InvoiceList } from "./_components/InvoiceList";
import { InvoiceListHeader } from "./_components/InvoiceListHeader";
import { InvoicePeriodFilter } from "./_components/InvoicePeriodFilter";
import { InvoiceSearchInput } from "./_components/InvoiceSearchInput";
import { InvoiceSummaryCards } from "./_components/InvoiceSummaryCards";
import { useInvoiceFilters } from "./_hooks/useInvoiceFilters";

export default function InvoicesPage() {
  const {
    query,
    setQuery,
    period,
    setPeriod,
    filteredInvoices,
    summary,
    loading,
    error,
  } = useInvoiceFilters();

  return (
    <div className="flex flex-col gap-5 p-4">
      <InvoiceHeader />

      <div className="flex flex-col gap-3">
        <div className="flex justify-end">
          <InvoicePeriodFilter value={period} onChange={setPeriod} />
        </div>
        <InvoiceSummaryCards
          unpaid={summary.unpaid}
          collected={summary.collected}
        />
      </div>

      <InvoiceListHeader />
      <InvoiceSearchInput value={query} onChange={setQuery} />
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
  );
}
