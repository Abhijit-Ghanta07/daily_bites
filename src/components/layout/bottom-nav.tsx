"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { PRIMARY_NAV_ITEMS } from "@/lib/nav-items";

export function BottomNav({ onMoreClick }: { onMoreClick: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface-container-lowest md:hidden">
      <div className="grid h-16 grid-cols-5">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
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

        <button
          type="button"
          onClick={onMoreClick}
          className="label-sm flex flex-col items-center justify-center gap-1 text-on-surface-variant"
        >
          <MoreHorizontal className="size-5" />
          More
        </button>
      </div>
    </nav>
  );
}
