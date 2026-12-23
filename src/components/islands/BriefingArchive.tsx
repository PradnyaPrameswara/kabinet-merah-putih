import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { useMemo, useState, type ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";
import type { ArchiveItem, FilterOption } from "@/types";

interface BriefingArchiveProps {
  items: ArchiveItem[];
  filters: FilterOption[];
  labels: UiStrings["archive"];
}

const ALL = "semua";

export function BriefingArchive({ items, filters, labels }: BriefingArchiveProps) {
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState<string>("");

  const visible = useMemo<ArchiveItem[]>(() => {
    const term = query.trim().toLowerCase();

    return items.filter(
      (item) =>
        (category === ALL || item.category === category) &&
        `${item.title} ${item.summary}`.toLowerCase().includes(term),
    );
  }, [items, category, query]);

  const handleCategory = (next: string | null): void => setCategory(next ?? ALL);
  const handleQuery = (event: ChangeEvent<HTMLInputElement>): void => setQuery(event.target.value);

  return (
    <div>
      <div className="bg-state pt-16 text-white lg:pt-20">
        <div className="container-page text-center">
          <h2 className="text-title">{labels.title}</h2>
          <p className="mt-4 text-lg text-slate-300">{labels.text}</p>
          <Input
            type="search"
            value={query}
            onChange={handleQuery}
            aria-label={labels.search}
            placeholder={labels.search}
            className="mx-auto mt-8 h-14 max-w-[30rem] rounded-none border-0 bg-slate-200 px-5 text-base text-foreground placeholder:text-slate-600"
          />
        </div>
        <div className="mt-8 overflow-x-auto [scrollbar-width:none]">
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

      <div className="container-page py-14 lg:py-20">
        <div className="measure">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {visible.length} {labels.shown}
          </p>
          {visible.length === 0 ? (
            <p className="py-12 text-lg text-muted-foreground">{labels.empty}</p>
          ) : (
            <ul className="mt-4 divide-y">
              {visible.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="group block py-6">
                    <span className="headline-link font-serif text-item">{item.title}</span>
                    <span className="mt-2.5 flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true" className="h-3.5 w-px bg-slate-400" />
                      <time dateTime={item.isoDate}>{item.date}</time>
                    </span>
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
