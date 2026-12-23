import type { Lang } from "@/types";
import { localePath } from "@/data/ui";

export const PAGE_PATHS = {
  administration: { id: "/administrasi/", en: "/en/administration/" },
  news: { id: "/berita/", en: "/en/news/" },
  actions: { id: "/kinerja/", en: "/en/actions/" },
  priorities: { id: "/prioritas/", en: "/en/priorities/" },
  palace: { id: "/istana-merdeka/", en: "/en/merdeka-palace/" },
  gallery: { id: "/galeri/", en: "/en/gallery/" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof PAGE_PATHS;

export function pagePath(page: PageKey, lang: Lang): string {
  return PAGE_PATHS[page][lang];
}

export function switchLanguagePath(pathname: string, lang: Lang): string {
  const page = Object.values(PAGE_PATHS).find((paths) => paths.id === pathname || paths.en === pathname);

  if (page) return page[lang];

  return localePath(pathname.replace(/^\/en(?=\/)/, ""), lang);
}
