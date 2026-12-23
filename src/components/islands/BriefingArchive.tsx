import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { DocumentMeta } from "@/components/DocumentMeta";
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

  const visible = useMemo<ArchiveItem[]>(
    () =>
      items.filter(
        (item) =>
          (category === ALL || item.category === category) &&
          `${item.title} ${item.summary}`.toLowerCase().includes(term),
      ),
    [items, category, term],
  );

  const listed = isUnfiltered ? visible.filter((item) => item.id !== leadId) : visible;

  const handleCategory = (next: string | null): void => setCategory(next ?? ALL);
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
        <div className="mt-10 overflow-x-auto [scrollbar-width:none]">
          <div className="mx-auto w-max px-5">
            <SegmentedControl
              aria-label={labels.filter}
              value={category}
              onValueChange={handleCategory}
              className="filter-tabs"
            >
              <SegmentedControlIndicator />
              {[{ value: ALL, label: labels.all }, ...filters].map((filter) => (
                <SegmentedControlItem
                  key={filter.value}
                  value={filter.value}
                  className="caps flex min-h-14 cursor-pointer items-center px-5 whitespace-nowrap text-slate-300 transition-colors duration-150 hover:text-white data-checked:text-white xl:px-7"
                >
                  {filter.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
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
