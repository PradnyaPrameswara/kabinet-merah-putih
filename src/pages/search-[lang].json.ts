import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { CATEGORY_LABELS } from "@/data/categories";
import { documentPath, getAllDocuments } from "@/data/documents";
import { getNavigation } from "@/data/navigation";
import { leaderPath, UI } from "@/data/ui";
import type { Lang, SearchEntry } from "@/types";

export const getStaticPaths: GetStaticPaths = () => [
  { params: { lang: "id" } },
  { params: { lang: "en" } },
];

export const GET: APIRoute = async ({ params }) => {
  const lang: Lang = params.lang === "en" ? "en" : "id";
  const ui = UI[lang];
  const items = getNavigation(lang);
  const [leaders, documents] = await Promise.all([getCollection("leaders"), getAllDocuments()]);

  const entries: SearchEntry[] = [
    ...leaders.map((leader) => ({
      title: leader.data.name,
      kind: `${ui.search.profile} · ${leader.data.office[lang]}`,
      text: leader.data.summary[lang],
      href: leaderPath(leader.id, lang),
    })),
    ...items.map((item) => ({ title: item.label, kind: ui.search.page, href: item.href })),
    ...documents.map((document) => ({
      title: document.data.title[lang],
      kind: CATEGORY_LABELS[document.data.category][lang],
      text: document.data.summary[lang],
      href: documentPath(document.id, lang),
    })),
  ];

  return new Response(JSON.stringify(entries), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
