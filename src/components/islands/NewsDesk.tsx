import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { SearchIcon } from "lucide-react";
import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";
import type { DocumentItem, FilterOption } from "@/types";

interface NewsDeskProps {
  items: DocumentItem[];
  categories: FilterOption[];
  labels: UiStrings["archive"];
  page: UiStrings["pages"]["news"];
  children: ReactNode;
}

const ALL = "all";

export function NewsDesk({ items, categories, labels, page, children }: NewsDeskProps) {
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState<string>("");
  const term = query.trim().toLowerCase();
  const latest = items[0];

  const found = useMemo<DocumentItem[]>(
    () => items.filter((item) => `${item.title} ${item.summary}`.toLowerCase().includes(term)),
    [items, term],
  );

  const visible = category === ALL ? found : found.filter((item) => item.category === category);

  const options = [{ value: ALL, label: labels.all }, ...categories].map((option) => ({
    ...option,
    count: option.value === ALL ? found.length : found.filter((item) => item.category === option.value).length,
  }));

  const handleQuery = (event: ChangeEvent<HTMLInputElement>): void => setQuery(event.target.value);

  return (
    <div>
      <header className="container-page pt-10 lg:pt-14">
        <h1 className="text-center text-display">{page.title}</h1>
        <div className="mt-8 grid items-center gap-x-8 gap-y-1 border-t-4 border-b border-double border-t-foreground border-b-foreground py-1.5 md:grid-cols-[1fr_auto_1fr]">
          <p className="py-2 text-sm text-muted-foreground max-md:text-center">
            {page.updated}{" "}
            {latest && (
              <time dateTime={latest.isoDate} className="font-mono text-foreground">
                {latest.date}
              </time>
            )}
          </p>
          <p className="hidden text-sm text-muted-foreground lg:block">{page.text}</p>
          <div className="relative md:col-start-3 md:w-72 md:justify-self-end">
            <SearchIcon aria-hidden="true" className="absolute top-3.5 left-0 size-4 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={handleQuery}
              aria-label={labels.search}
              placeholder={labels.search}
              className="h-11 border-0 bg-transparent pr-0 pl-7 text-base shadow-none"
            />
          </div>
        </div>
      </header>

      {term === "" && children}

      <section className="container-page pt-12 pb-20 lg:pb-28">
        <div className="border-t-2 border-foreground pt-6 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-14">
          <div>
            <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]">
              <h2 className="text-headline">{term === "" ? page.archive : page.results}</h2>
              <p aria-live="polite" className="mt-1 text-sm text-muted-foreground">
                {visible.length} {labels.shown}
              </p>
              <div className="-mx-5 mt-5 overflow-x-auto px-5 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:px-0">
                <SegmentedControl
                  orientation="vertical"
                  aria-label={labels.filter}
                  value={category}
                  onValueChange={(next) => setCategory(next ?? ALL)}
                  className="filter-list w-max border-b lg:w-full lg:flex-col lg:border-b-0 lg:border-l"
                >
                  <SegmentedControlIndicator />
                  {options.map((option) => (
                    <SegmentedControlItem
                      key={option.value}
                      value={option.value}
                      className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-sm whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground data-checked:text-foreground"
                    >
                      {option.label}
                      <span className="font-mono text-xs">{option.count}</span>
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="py-12 text-lg text-muted-foreground">{labels.empty}</p>
          ) : (
            <ul className="divide-y max-lg:mt-4">
              {visible.map((item) => (
                <li
                  key={item.id}
                  className="group relative grid gap-5 py-7 first:lg:pt-0 md:grid-cols-[1fr_12rem] md:gap-10"
                >
                  <div>
                    <p className="caps text-crimson">{item.categoryLabel}</p>
                    <h3 className="mt-3 font-serif text-item">
                      <a href={item.href} className="headline-link after:absolute after:inset-0">
                        {item.title}
                      </a>
                    </h3>
                    <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">{item.summary}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-start">
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail.src}
                        srcSet={item.thumbnail.srcSet}
                        sizes="12rem"
                        width={item.thumbnail.width}
                        height={item.thumbnail.height}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/2] w-32 object-cover md:w-full"
                      />
                    )}
                    <time dateTime={item.isoDate} className="font-mono text-xs text-muted-foreground">
                      {item.date}
                    </time>
                    <Badge variant="outline" className="shrink text-left whitespace-normal">
                      {item.sourceName}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
