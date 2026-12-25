import type { Lang } from "@/types";
import { localePath, stripBase, withBase } from "@/data/ui";

export const PAGE_PATHS = {
  administration: { id: "/administrasi/", en: "/en/administration/" },
  news: { id: "/berita/", en: "/en/news/" },
  actions: { id: "/kinerja/", en: "/en/actions/" },
  priorities: { id: "/prioritas/", en: "/en/priorities/" },
  palace: { id: "/istana-merdeka/", en: "/en/merdeka-palace/" },
  gallery: { id: "/galeri/", en: "/en/gallery/" },
  archive: { id: "/arsip/", en: "/en/archive/" },
  jdih: { id: "/jdih/", en: "/en/jdih/" },
  officialSite: { id: "/laman-resmi/", en: "/en/official-site/" },
  complaints: { id: "/lapor/", en: "/en/lapor/" },
  privacy: { id: "/kebijakan-privasi/", en: "/en/privacy/" },
  accessibility: { id: "/aksesibilitas/", en: "/en/accessibility/" },
} as const satisfies Record<string, Record<Lang, string>>;

type PageKey = keyof typeof PAGE_PATHS;

export function pagePath(page: PageKey, lang: Lang): string {
  return withBase(PAGE_PATHS[page][lang]);
}

export function switchLanguagePath(pathname: string, lang: Lang): string {
  const stripped = stripBase(pathname);
  const page = Object.values(PAGE_PATHS).find((paths) => paths.id === stripped || paths.en === stripped);

  if (page) return withBase(page[lang]);

  return localePath(stripped.replace(/^\/en(?=\/)/, ""), lang);
}
