import type { CollectionEntry } from "astro:content";
import { CATEGORY_LABELS } from "@/data/categories";
import { documentPath } from "@/data/documents";
import { formatDate } from "@/data/ui";
import type { DocumentItem, Lang } from "@/types";

export function toDocumentItem({ id, data }: CollectionEntry<"documents">, lang: Lang): DocumentItem {
  return {
    id,
    title: data.title[lang],
    summary: data.summary[lang],
    category: data.category,
    categoryLabel: CATEGORY_LABELS[data.category][lang],
    date: formatDate(data.date, lang),
    isoDate: data.date.toISOString(),
    href: documentPath(id, lang),
    year: String(data.date.getUTCFullYear()),
    number: data.number,
    sourceUrl: data.source.url,
    sourceName: data.source.name,
  };
}
