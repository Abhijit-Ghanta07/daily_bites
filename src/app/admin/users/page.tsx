"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/auth";
import { UserList } from "./_components/UserList";
import { UserSearchInput } from "./_components/UserSearchInput";
import { UserSortDropdown } from "./_components/UserSortDropdown";
import { useUserListFilters } from "./_hooks/useUserListFilters";
import { useUsersQuery } from "./_query/users-query";

const ROLE_FILTERS: { label: string; value: Role | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "Vendors", value: "VENDOR" },
  { label: "Staff", value: "STAFF" },
  { label: "Admins", value: "ADMIN" },
];

export default function UsersPage() {
  const [roleFilter, setRoleFilter] = useState<Role | "ALL">("ALL");
  const { query, setQuery, sortBy, setSortBy, searchAndSort } = useUserListFilters();

  const { data: users, isLoading, error } = useUsersQuery({
    ...(roleFilter !== "ALL" ? { role: roleFilter } : {}),
    ...searchAndSort,
  });

  return (
    <div className="flex flex-col p-4">
      {/* Header, role pills and search/sort stay pinned to the top of the
          scroll area; only the list scrolls underneath. */}
      <div className="sticky top-0 z-10 flex flex-col gap-5 bg-background pb-5">
        <div className="flex items-start justify-between gap-3">
          <h1 className="headline-lg-mobile text-on-surface">Vendors & Staff</h1>
          <Link href={ROUTES.ADMIN.USER_ADD} className={buttonVariants({ size: "sm" })}>
            <Plus className="size-4" />
            Add
          </Link>
        </div>

        <div className="flex gap-2">
          {ROLE_FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setRoleFilter(filter.value)}
              className={cn(
                "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
                roleFilter === filter.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-on-surface-variant"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <UserSearchInput value={query} onChange={setQuery} />
          <UserSortDropdown value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      <div className="pb-4">
        {error && (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-destructive">
            Failed to load accounts: {error.message}
          </p>
        )}

        {!error && isLoading && (
          <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
            Loading accounts…
          </p>
        )}

        {!error && !isLoading && <UserList users={users ?? []} />}
      </div>
    </div>
  );
}
