export interface TocItem {
  id: string;
  label: string;
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="Table of contents" className="hidden lg:block">
      <div className="sticky top-24 flex flex-col gap-1">
        <p className="label-sm px-3 pb-2 text-muted-foreground uppercase">
          On this page
        </p>
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="body-sm rounded-md px-3 py-1.5 text-on-surface-variant hover:bg-muted hover:text-foreground"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
