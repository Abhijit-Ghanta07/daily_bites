import { Fragment } from "react";

import { Separator } from "@/components/ui/separator";

const LINK_GROUPS = [
  [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  [
    { label: "Support", href: "#" },
    { label: "Safety", href: "#" },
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
              <a
                href={link.href}
                className="body-sm text-on-surface-variant hover:text-primary"
              >
                {link.label}
              </a>
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
