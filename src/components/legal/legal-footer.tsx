import Link from "next/link";
import { Fragment } from "react";

import { Separator } from "@/components/ui/separator";
import { ROUTES } from "@/lib/routes";

const LINKS = [
  { label: "Terms of Service", href: ROUTES.LEGAL.TERMS },
  { label: "Privacy Policy", href: ROUTES.LEGAL.PRIVACY },
  { label: "Support", href: ROUTES.LEGAL.SUPPORT },
  { label: "Safety", href: ROUTES.LEGAL.SAFETY },
];

export function LegalFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {LINKS.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && (
                <Separator orientation="vertical" className="h-3.5" />
              )}
              <Link
                href={link.href}
                className="body-sm text-on-surface-variant hover:text-primary"
              >
                {link.label}
              </Link>
            </Fragment>
          ))}
        </div>
        <p className="body-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} DailyBites. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
