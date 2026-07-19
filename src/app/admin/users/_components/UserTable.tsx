"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Pencil, Power, Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getInitials } from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import type { Role } from "@/types/auth";
import type { AdminUser } from "../_query/users-api";
import { useDeleteUserMutation, useToggleUserActiveMutation } from "../_query/users-query";

const ROLE_BADGE_VARIANT: Record<Role, "default" | "secondary" | "muted"> = {
  ADMIN: "default",
  VENDOR: "secondary",
  STAFF: "muted",
};

const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Admin",
  VENDOR: "Vendor",
  STAFF: "Staff",
};

type UserTableProps = {
  users: AdminUser[];
};

export function UserTable({ users }: UserTableProps) {
  const router = useRouter();
  const [pendingDelete, setPendingDelete] = useState<AdminUser | null>(null);
  const toggleActive = useToggleUserActiveMutation();
  const deleteUser = useDeleteUserMutation();

  if (users.length === 0) {
    return (
      <p className="body-sm p-10 text-center text-muted-foreground">
        No accounts found.
      </p>
    );
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Vendor</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-12 text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <button
                    type="button"
                    onClick={() => router.push(ROUTES.ADMIN.USER_EDIT(String(user.id)))}
                    className="flex items-center gap-3 text-left"
                  >
                    <span className="label-md flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                      {getInitials(user.name)}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="body-md truncate text-foreground hover:underline">
                        {user.name}
                      </span>
                      <span className="body-sm truncate text-muted-foreground">
                        {user.email ?? user.phone ?? "—"}
                      </span>
                    </span>
                  </button>
                </TableCell>
                <TableCell>
                  <Badge variant={ROLE_BADGE_VARIANT[user.role]}>
                    {ROLE_LABELS[user.role]}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {user.role === "STAFF" ? (user.vendor?.name ?? "—") : "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={user.isActive ? "success" : "destructive"}>
                    {user.isActive ? "Active" : "Disabled"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Actions for ${user.name}`}
                      className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => router.push(ROUTES.ADMIN.USER_EDIT(String(user.id)))}
                      >
                        <Pencil className="size-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          toggleActive.mutate({ id: user.id, isActive: !user.isActive })
                        }
                      >
                        <Power className="size-4" />
                        {user.isActive ? "Disable" : "Enable"}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => setPendingDelete(user)}
                      >
                        <Trash2 className="size-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
          ))}
        </TableBody>
      </Table>

      <AlertDialog
        open={!!pendingDelete}
        onOpenChange={(open) => !open && setPendingDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {pendingDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes their account. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              loading={deleteUser.isPending}
              onClick={() => {
                if (!pendingDelete) return;
                deleteUser.mutate(pendingDelete.id, {
                  onSuccess: () => setPendingDelete(null),
                });
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
