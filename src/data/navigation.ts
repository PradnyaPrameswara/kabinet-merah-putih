import type { Lang, NavItem } from "@/types";
import { pagePath } from "@/data/routes";
import { leaderPath, UI } from "@/data/ui";

export function getNavigation(lang: Lang): NavItem[] {
  const { nav, footer, pages } = UI[lang];

  return [
    {
      label: nav.administration,
      href: pagePath("administration", lang),
      children: [
        { label: pages.overview, description: pages.overviewText, href: pagePath("administration", lang) },
        { label: "Prabowo Subianto", description: footer.president, href: leaderPath("prabowo-subianto", lang) },
        { label: "Amran Sulaiman", description: footer.vicePresident, href: leaderPath("amran-sulaiman", lang) },
      ],
    },
    { label: nav.news, href: pagePath("news", lang) },
    { label: nav.actions, href: pagePath("actions", lang) },
    { label: nav.priorities, href: pagePath("priorities", lang) },
    { label: nav.palace, href: pagePath("palace", lang) },
    { label: nav.gallery, href: pagePath("gallery", lang) },
  ];
}
