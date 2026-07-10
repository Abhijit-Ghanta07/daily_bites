"use client";

import Link from "next/link";
import { Menu, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export function TopHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-surface-container-lowest px-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <Menu />
        </button>
        <span className="headline-sm text-on-surface">Daily Bites</span>
      </div>

      <Link
        href={ROUTES.PROFILE}
        aria-label="Profile"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <UserRound />
      </Link>
    </header>
  );
}
