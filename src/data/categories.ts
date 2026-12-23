import type { Localized } from "@/types";

export const CATEGORIES = [
  "siaran-pers",
  "pidato",
  "perpres",
  "inpres",
  "kunjungan-kerja",
  "lembar-fakta",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, Localized> = {
  "siaran-pers": { id: "Siaran Pers", en: "Press Release" },
  pidato: { id: "Pidato", en: "Remarks" },
  perpres: { id: "Perpres", en: "Presidential Regulation" },
  inpres: { id: "Inpres", en: "Presidential Instruction" },
  "kunjungan-kerja": { id: "Kunjungan Kerja", en: "Working Visit" },
  "lembar-fakta": { id: "Lembar Fakta", en: "Fact Sheet" },
};
