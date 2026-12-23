import { DocumentMeta } from "@/components/DocumentMeta";
import type { DocumentItem } from "@/types";

interface DocumentEntryProps {
  item: DocumentItem;
  sourceLabel: string;
}

/* A list entry that leads to the document here and to its original source. */
export function DocumentEntry({ item, sourceLabel }: DocumentEntryProps) {
  return (
    <li>
      <a href={item.href} className="headline-link font-serif text-item">
        {item.title}
      </a>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 text-sm text-muted-foreground">
        <DocumentMeta label={item.categoryLabel} date={item.date} isoDate={item.isoDate} />
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-1.5 underline underline-offset-4 hover:text-foreground"
        >
          {sourceLabel}: {item.sourceName}
        </a>
      </div>
    </li>
  );
}
