"use client";

import { useState } from "react";

import { CUSTOMERS } from "@/lib/mock-data/customers";
import { AddCustomerFab } from "./_components/AddCustomerFab";
import { CustomerList } from "./_components/CustomerList";
import { CustomerSearchInput } from "./_components/CustomerSearchInput";
import { CustomerSummary } from "./_components/CustomerSummary";

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const filtered = CUSTOMERS.filter((customer) =>
    customer.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Customers</h1>
        <p className="body-md text-on-surface-variant">
          Manage your meal delivery customers
        </p>
      </div>

      <CustomerSearchInput value={query} onChange={setQuery} />
      <CustomerSummary customers={CUSTOMERS} />
      <CustomerList customers={filtered} />
      <AddCustomerFab />
    </div>
  );
}
