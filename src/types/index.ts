export type Lang = "id" | "en";

export type Localized = Record<Lang, string>;

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export interface SearchEntry {
  title: string;
  kind: string;
  text?: string;
  href: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  categoryLabel: string;
  date: string;
  isoDate: string;
  href: string;
}

export interface DocumentItem extends ArchiveItem {
  year: string;
  number?: string;
  sourceUrl: string;
  sourceName: string;
  thumbnail?: OptimizedImage;
}

export type GalleryCategory = "presidency" | "palaces" | "occasions" | "people";

export type GalleryFrame = "portrait" | "tall" | "square" | "landscape" | "wide";

export interface GalleryPhoto {
  id: string;
  category: GalleryCategory;
  frame: GalleryFrame;
  alt: string;
  author: string;
  license: string;
  date?: string;
  tile: OptimizedImage;
  full: OptimizedImage;
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface OptimizedImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

export interface PriorityMetric {
  value: string;
  label: string;
  sourceUrl: string;
}

export interface PriorityPanel {
  id: string;
  tab: string;
  heading: string;
  summary: string;
  points: string[];
  metrics: PriorityMetric[];
  image: OptimizedImage;
  crop: "top" | "center";
}
