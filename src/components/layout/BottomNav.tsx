"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { PRIMARY_NAV_ITEMS, getActiveNavHref } from "@/lib/nav-items";

export function BottomNav() {
  const pathname = usePathname();
  const activeHref = getActiveNavHref(pathname, PRIMARY_NAV_ITEMS);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface-container-lowest md:hidden">
      <div className="grid h-16 grid-cols-5">
        {PRIMARY_NAV_ITEMS.map((item) => {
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
