"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Utensils } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useLogout } from "@/hooks/useLogout";
import { useRole } from "@/hooks/useRole";
import { getActiveNavHref, getNavItems } from "@/lib/nav-items";
import { cn } from "@/lib/utils";

export function NavSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const doLogout = useLogout();
  const role = useRole();
  // See BottomNav for why a null role renders a skeleton rather than a
  // fallback role's list.
  const navItems = role ? getNavItems(role) : null;
  const activeHref = navItems ? getActiveNavHref(pathname, navItems) : null;

  function logout() {
    onOpenChange(false);
    doLogout();
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-primary">
            <Utensils className="size-5 shrink-0" />
            Daily Bites
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 px-2">
          {!navItems
            ? Array.from({ length: 7 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3 px-3 py-2">
                  <Skeleton className="size-5 rounded-full" />
                  <Skeleton className="h-3.5 w-24 rounded-full" />
                </div>
              ))
            : navItems.map((item) => {
                const active = item.href === activeHref;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => onOpenChange(false)}
                    className={cn(
                      "body-md flex items-center gap-3 rounded-md px-3 py-2",
                      active
                        ? "bg-primary-container/10 text-primary"
                        : "text-on-surface-variant hover:bg-accent hover:text-on-surface"
                    )}
                  >
                    <Icon className="size-5" />
                    {item.label}
                  </Link>
                );
              })}
        </nav>

        <SheetFooter>
          <Button variant="destructive" className="h-11 w-full" onClick={logout}>
            <LogOut className="size-4" />
            Log Out
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
