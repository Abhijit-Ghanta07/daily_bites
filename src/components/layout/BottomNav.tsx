"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { useRole } from "@/hooks/useRole";
import { getActiveNavHref, getPrimaryNavItems } from "@/lib/nav-items";

export function BottomNav() {
  const pathname = usePathname();
  const role = useRole();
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
