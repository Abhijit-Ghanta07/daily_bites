import type { ReactNode } from "react";

import { TableOfContents, type TocItem } from "@/components/legal/table-of-contents";

export function LegalArticle({
  eyebrow,
  title,
  lastUpdated,
  intro,
  toc,
  children,
}: {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro?: ReactNode;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_1fr] lg:gap-16 lg:py-16">
      <TableOfContents items={toc} />

      <article className="min-w-0 max-w-3xl">
        <header className="mb-10">
          <p className="label-md text-primary">{eyebrow}</p>
          <h1 className="headline-lg-mobile mt-2 text-foreground sm:headline-lg">
            {title}
          </h1>
          <p className="body-sm mt-3 text-muted-foreground">
            Last updated {lastUpdated}
          </p>
          {intro && <p className="body-md mt-4 text-on-surface-variant">{intro}</p>}
        </header>

        <div className="flex flex-col gap-8">{children}</div>
      </article>
    </div>
  );
}
