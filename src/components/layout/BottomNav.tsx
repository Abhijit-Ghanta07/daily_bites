"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useRole } from "@/hooks/useRole";
import { getActiveNavHref, getPrimaryNavItems, PRIMARY_NAV_ITEM_COUNT } from "@/lib/nav-items";

export function BottomNav() {
  const pathname = usePathname();
  const role = useRole();

  // `role` is null for a brief instant while the session hydrates — every
  // role's primary list has the same item count, so the grid columns below
  // never actually change, but which LABEL sits in which slot does (e.g.
  // vendor's slot 4 is "Meal Plans", staff's is "Delivery History"). Picking
  // a fallback role's list here would flash the wrong label in that slot, so
  // this renders neutral skeletons instead until the real role is known.
  if (!role) {
    return (
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface-container-lowest md:hidden print:hidden">
        <div
          className="grid h-16"
          style={{ gridTemplateColumns: `repeat(${PRIMARY_NAV_ITEM_COUNT}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: PRIMARY_NAV_ITEM_COUNT }).map((_, index) => (
            <div key={index} className="flex flex-col items-center justify-center gap-1.5">
              <Skeleton className="size-5 rounded-full" />
              <Skeleton className="h-2.5 w-8 rounded-full" />
            </div>
          ))}
        </div>
      </nav>
    );
  }

  const navItems = getPrimaryNavItems(role);
  const activeHref = getActiveNavHref(pathname, navItems);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface-container-lowest md:hidden print:hidden">
      <div
        className="grid h-16"
        style={{ gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))` }}
      >
        {navItems.map((item) => {
          const active = item.href === activeHref;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "label-sm flex flex-col items-center justify-center gap-1",
                active ? "text-primary" : "text-on-surface-variant"
              )}
            >
              <Icon className="size-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
