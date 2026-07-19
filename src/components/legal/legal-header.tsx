import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ROUTES } from "@/lib/routes";

export function LegalHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href={ROUTES.ROOT} className="flex items-center gap-2">
          <Image src="/logos/logo.png" alt="DailyBites" width={28} height={28} />
          <span className="font-heading text-sm font-semibold text-foreground">
            DailyBites
          </span>
        </Link>

        <Link
          href={ROUTES.AUTH.LOGIN}
          className="label-md flex items-center gap-1.5 text-on-surface-variant hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          Back to sign in
        </Link>
      </div>
    </header>
  );
}
