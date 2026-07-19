import Link from "next/link";
import { Fragment } from "react";

import { Separator } from "@/components/ui/separator";
import { ROUTES } from "@/lib/routes";

const LINK_GROUPS = [
  [
    { label: "Terms of Service", href: ROUTES.LEGAL.TERMS },
    { label: "Privacy Policy", href: ROUTES.LEGAL.PRIVACY },
  ],
  [
    { label: "Support", href: ROUTES.LEGAL.SUPPORT },
    { label: "Safety", href: ROUTES.LEGAL.SAFETY },
  ],
];

export function LoginFooterLinks() {
  return (
    <div className="mt-8 flex flex-col items-center gap-4">
      {LINK_GROUPS.map((group, groupIndex) => (
        <div key={groupIndex} className="flex items-center gap-3">
          {group.map((link, index) => (
            <Fragment key={link.label}>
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
      ))}
    </div>
  );
}
