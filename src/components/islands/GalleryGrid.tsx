import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { cn } from "cn";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { UiStrings } from "@/data/ui";
import type { GalleryCategory, GalleryPhoto, GalleryFrame } from "@/types";

interface GalleryGridProps {
  photos: GalleryPhoto[];
  creditsHref: string;
  closeLabel: string;
  labels: UiStrings["pages"]["gallery"];
}

interface TileProps {
  photo: GalleryPhoto;
  className: string;
  sizes: string;
  openLabel: string;
  eager: boolean;
  onOpen: () => void;
  register: (element: HTMLButtonElement | null) => void;
}

type Filter = "all" | GalleryCategory;

const FILTERS: Filter[] = ["all", "presidency", "palaces", "occasions", "people"];

const FRAMES: Record<GalleryFrame, string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[2/3]",
  square: "aspect-square",
  landscape: "aspect-[3/2]",
  wide: "aspect-[16/9]",
};

const pad = (value: number): string => String(value).padStart(2, "0");

function Tile({ photo, className, sizes, openLabel, eager, onOpen, register }: TileProps) {
  return (
    <button
      type="button"
      ref={register}
      onClick={onOpen}
      aria-label={`${openLabel}: ${photo.alt}`}
      className={cn(
        "group relative block w-full cursor-zoom-in overflow-hidden bg-secondary focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-gold-bright",
        className,
      )}
    >
      <img
        src={photo.tile.src}
        srcSet={photo.tile.srcSet}
        sizes={sizes}
        width={photo.tile.width}
        height={photo.tile.height}
        alt=""
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="size-full object-cover object-[50%_35%]"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/90 via-primary/60 to-transparent px-4 pt-14 pb-4 text-left text-sm text-white opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
        {photo.alt}
        {photo.date && <span className="mt-1 block font-mono text-xs text-slate-200">{photo.date}</span>}
      </span>
    </button>
  );
}

export function GalleryGrid({ photos, creditsHref, closeLabel, labels }: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<boolean>(false);
  const [index, setIndex] = useState<number>(0);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  const shown = filter === "all" ? photos : photos.filter((item) => item.category === filter);
  const photo = shown[index];

  const show = (next: number): void => {
    setIndex(next);
    setOpen(true);
  };

  const step = (offset: number): void => setIndex((current) => (current + offset + shown.length) % shown.length);

  const handleFilter = (next: string | null): void => {
    setFilter(FILTERS.find((value) => value === next) ?? "all");
    setIndex(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === "ArrowLeft") step(-1);

    if (event.key === "ArrowRight") step(1);
  };

  const returnFocus = (event: Event): void => {
    event.preventDefault();
    tiles.current[index]?.focus();
  };

  const renderTile = (item: GalleryPhoto, position: number, className: string, sizes: string) => (
    <Tile
      key={item.id}
      photo={item}
      className={className}
      sizes={sizes}
      openLabel={labels.open}
      eager={position < 4}
      onOpen={() => show(position)}
      register={(element) => {
        tiles.current[position] = element;
      }}
    />
  );

  const [feature, ...wall] = shown;

  return (
    <>
      <header className="container-wide flex flex-col gap-8 pt-12 lg:flex-row lg:items-end lg:justify-between lg:pt-16">
        <div>
          <p className="caps text-muted-foreground">{labels.kicker}</p>
          <h1 className="mt-3 flex items-start gap-4 text-display">
            {labels.title}
            <span aria-live="polite" className="mt-[0.6em] font-mono text-sm tracking-normal text-muted-foreground">
              {shown.length} {labels.count}
            </span>
          </h1>
        </div>
        <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:px-0">
          <SegmentedControl
            aria-label={labels.filter}
            value={filter}
            onValueChange={handleFilter}
            className="filter-tabs filter-tabs-light gap-7"
          >
            <SegmentedControlIndicator />
            {FILTERS.map((value) => (
              <SegmentedControlItem
                key={value}
                value={value}
                className="flex min-h-11 cursor-pointer items-center text-sm whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground data-checked:text-foreground"
              >
                {labels.categories[value]}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
      </header>

      <div className="mt-8 px-1 pb-20 lg:mt-10 lg:pb-28">
        {feature && renderTile(feature, 0, "aspect-[4/3] md:aspect-[21/9]", "100vw")}
        <div className="mt-1 columns-1 gap-1 sm:columns-2 lg:columns-3">
          {wall.map((item, position) =>
            renderTile(
              item,
              position + 1,
              cn("mb-1 break-inside-avoid", FRAMES[item.frame]),
              "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw",
            ),
          )}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        {photo && (
          <DialogContent
            closeLabel={closeLabel}
            onKeyDown={handleKeyDown}
            onCloseAutoFocus={returnFocus}
            className="flex h-dvh max-w-none flex-col gap-0 rounded-none border-0 bg-navy-deep p-0 text-white sm:max-w-none [&>[data-slot=dialog-close]]:top-1.5 [&>[data-slot=dialog-close]]:right-2 [&>[data-slot=dialog-close]]:grid [&>[data-slot=dialog-close]]:size-11 [&>[data-slot=dialog-close]]:place-items-center [&>[data-slot=dialog-close]]:opacity-100 [&>[data-slot=dialog-close]]:data-[state=open]:bg-transparent [&>[data-slot=dialog-close]]:data-[state=open]:text-white [&>[data-slot=dialog-close]_svg]:size-6"
          >
            <p className="absolute top-4 left-5 font-mono text-sm text-slate-300 md:left-10">
              {pad(index + 1)} / {pad(shown.length)}
            </p>
            <div className="flex min-h-0 flex-1 items-center justify-center px-2 pt-14 md:px-20">
              <img
                key={photo.id}
                src={photo.full.src}
                srcSet={photo.full.srcSet}
                sizes="100vw"
                width={photo.full.width}
                height={photo.full.height}
                alt={photo.alt}
                className="max-h-full w-auto max-w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-4 px-5 py-6 md:flex-row md:items-end md:justify-between md:px-10">
              <div aria-live="polite" className="max-w-3xl">
                <DialogTitle className="font-sans text-lg leading-snug font-normal">{photo.alt}</DialogTitle>
                <DialogDescription className="mt-2 text-slate-300">
                  {photo.date && <span className="font-mono">{photo.date}. </span>}
                  {labels.photographer}: {photo.author}. {photo.license}.{" "}
                  <a href={creditsHref} className="text-white underline underline-offset-4">
                    {labels.license}
                  </a>
                </DialogDescription>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="ghost"
                  aria-label={labels.previous}
                  onClick={() => step(-1)}
                  className="size-11 border border-white/50 hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeftIcon className="size-5" />
                </Button>
                <Button
                  variant="ghost"
                  aria-label={labels.next}
                  onClick={() => step(1)}
                  className="size-11 border border-white/50 hover:bg-white/10 hover:text-white"
                >
                  <ChevronRightIcon className="size-5" />
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
