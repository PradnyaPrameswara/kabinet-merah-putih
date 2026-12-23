import { useState, type ChangeEvent, type ReactNode } from "react";
import { DocumentMeta } from "@/components/DocumentMeta";
import { FilterTabs } from "@/components/islands/FilterTabs";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";
import type { ArchiveItem, FilterOption } from "@/types";

interface BriefingArchiveProps {
  items: ArchiveItem[];
  filters: FilterOption[];
  labels: UiStrings["archive"];
  heading?: "h1" | "h2";
  /* The lead story, passed as children, replaces its own list entry until the reader searches or filters. */
  leadId?: string;
  children?: ReactNode;
}

const ALL = "semua";

export function BriefingArchive({ items, filters, labels, heading: Heading = "h2", leadId, children }: BriefingArchiveProps) {
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState<string>("");
  const term = query.trim().toLowerCase();
  const isUnfiltered = category === ALL && term === "";

  const visible = items.filter(
    (item) =>
      (category === ALL || item.category === category) &&
      `${item.title} ${item.summary}`.toLowerCase().includes(term),
  );

  const listed = isUnfiltered ? visible.filter((item) => item.id !== leadId) : visible;

  const handleQuery = (event: ChangeEvent<HTMLInputElement>): void => setQuery(event.target.value);

  return (
    <div>
      <div className="bg-state pt-16 text-white lg:pt-20">
        <div className="container-page text-center">
          <Heading className="text-title lg:text-[4rem]">{labels.title}</Heading>
          <Input
            type="search"
            value={query}
            onChange={handleQuery}
            aria-label={labels.search}
            placeholder={labels.search}
            className="mx-auto mt-10 h-16 max-w-[30rem] border-0 bg-slate-200 px-5 text-base text-foreground shadow-none placeholder:text-slate-600"
          />
        </div>
        <div className="mt-10">
          <FilterTabs
            label={labels.filter}
            options={[{ value: ALL, label: labels.all }, ...filters]}
            value={category}
            onChange={setCategory}
          />
        </div>
      </div>

      {isUnfiltered && children}

      <div className="container-page py-16 lg:py-24">
        <div className="measure">
          <p aria-live="polite" className="sr-only">
            {visible.length} {labels.shown}
          </p>
          {visible.length === 0 ? (
            <p className="py-12 text-lg text-muted-foreground">{labels.empty}</p>
          ) : (
            <ul className="space-y-10">
              {listed.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="group block">
                    <span className="headline-link font-serif text-item">{item.title}</span>
                    <DocumentMeta
                      label={item.categoryLabel}
                      date={item.date}
                      isoDate={item.isoDate}
                      className="mt-2.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
