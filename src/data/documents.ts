import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { localePath } from "@/data/ui";
import type { Lang } from "@/types";

export async function getAllDocuments(): Promise<CollectionEntry<"documents">[]> {
  const documents = await getCollection("documents");

  return documents.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/* The homepage lists a curated set; entries marked `homepage: false` appear on inner pages only. */
export async function getDocuments(): Promise<CollectionEntry<"documents">[]> {
  const documents = await getAllDocuments();

  return documents.filter((document) => document.data.homepage);
}

export function documentPath(id: string, lang: Lang): string {
  return localePath(`/berita/${id}/`, lang);
}

type Translatable = CollectionEntry<"documents"> | CollectionEntry<"leaders">;

export async function getLocalizedBody(
  entry: Translatable,
  lang: Lang,
): Promise<Translatable | CollectionEntry<"translations">> {
  if (lang === "id") return entry;
  const id = `${entry.collection}/${entry.id}`;
  const translation = await getEntry("translations", id);

  if (!translation) throw new Error(`Missing English body: src/content/en/${id}.md`);

  return translation;
}
