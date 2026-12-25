import { getImage } from "astro:assets";
import { getEntry, type CollectionEntry } from "astro:content";
import type { Lang, OptimizedImage } from "@/types";

type Photo = CollectionEntry<"photos">;

export async function optimizePhoto(photo: Photo, lang: Lang, widths: number[]): Promise<OptimizedImage> {
  const { src, alt } = photo.data;
  const image = await getImage({ src, widths, format: "webp" });

  return { src: image.src, srcSet: image.srcSet.attribute, width: src.width, height: src.height, alt: alt[lang] };
}

export async function getPhoto(id: string): Promise<Photo> {
  const photo = await getEntry("photos", id);

  if (!photo) throw new Error(`Unknown photo: ${id}`);

  return photo;
}
