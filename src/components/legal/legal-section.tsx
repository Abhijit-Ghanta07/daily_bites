import type { ReactNode } from "react";

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-8 first:mt-0 first:border-t-0 first:pt-0">
      <h2 className="headline-sm text-foreground">{title}</h2>
      <div className="body-md mt-3 flex flex-col gap-3 text-on-surface-variant [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-3 [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}
