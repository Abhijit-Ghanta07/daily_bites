"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { getInitials } from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../_query/users-api";

const ROLE_STYLES: Record<Role, string> = {
  ADMIN: "bg-primary-container/15 text-primary",
  VENDOR: "bg-secondary-container text-on-secondary-container",
  STAFF: "bg-muted text-on-surface-variant",
};

const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Admin",
  VENDOR: "Vendor",
  STAFF: "Staff",
};

type UserListProps = {
  users: AdminUser[];
};

export function UserList({ users }: UserListProps) {
  if (users.length === 0) {
    return (
      <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
        No accounts found.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      {users.map((user, index) => (
        <Link
          key={user.id}
          href={ROUTES.ADMIN.USER_EDIT(String(user.id))}
          className={cn(
            "flex items-center gap-3 p-4 hover:bg-muted",
            index < users.length - 1 && "border-b border-border"
          )}
        >
          <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
            {getInitials(user.name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="body-md text-on-surface">{user.name}</p>
            <p className="body-sm truncate text-on-surface-variant">
              {user.email ?? user.phone ?? "—"}
              {user.role === "STAFF" && user.vendor && ` • under ${user.vendor.name}`}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {!user.isActive && (
              <span className="label-sm rounded-full bg-error-container px-2.5 py-1 text-on-error-container">
                Disabled
              </span>
            )}
            <span className={cn("label-sm rounded-full px-2.5 py-1", ROLE_STYLES[user.role])}>
              {ROLE_LABELS[user.role]}
            </span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
        </Link>
      ))}
    </div>
  );
}
