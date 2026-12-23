import { useState, type ChangeEvent } from "react";
import { DocumentEntry } from "@/components/DocumentEntry";
import { FilterTabs } from "@/components/islands/FilterTabs";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";
import type { DocumentItem } from "@/types";

interface DocumentArchiveProps {
  items: DocumentItem[];
  years: string[];
  page: UiStrings["pages"]["archive"];
  labels: UiStrings["archive"];
  yearLabels: { filter: string; all: string };
  sourceLabel: string;
}

const ALL = "all";

export function DocumentArchive({ items, years, page, labels, yearLabels, sourceLabel }: DocumentArchiveProps) {
  const [year, setYear] = useState<string>(ALL);
  const [query, setQuery] = useState<string>("");
  const term = query.trim().toLowerCase();

  const visible = items.filter(
    (item) =>
      (year === ALL || item.year === year) &&
      `${item.title} ${item.summary} ${item.categoryLabel}`.toLowerCase().includes(term),
  );

  const groups = years.map((value) => ({ value, items: visible.filter((item) => item.year === value) }));
  const handleQuery = (event: ChangeEvent<HTMLInputElement>): void => setQuery(event.target.value);

  return (
    <div>
      <div className="bg-state pt-16 text-white lg:pt-20">
        <div className="container-page text-center">
          <h1 className="text-title lg:text-[4rem]">{page.title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">{page.text}</p>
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
            label={yearLabels.filter}
            options={[{ value: ALL, label: yearLabels.all }, ...years.map((value) => ({ value, label: value }))]}
            value={year}
            onChange={setYear}
          />
        </div>
      </div>

      <div className="container-page py-16 lg:py-24">
        <div className="measure space-y-16 lg:space-y-20">
          <p aria-live="polite" className="sr-only">
            {visible.length} {labels.shown}
          </p>
          {visible.length === 0 && <p className="text-lg text-muted-foreground">{labels.empty}</p>}
          {groups.map(
            (group) =>
              group.items.length > 0 && (
                <section key={group.value} aria-labelledby={`tahun-${group.value}`}>
                  <h2 id={`tahun-${group.value}`} className="text-headline">
                    {group.value}
                  </h2>
                  <ul className="mt-8 space-y-8">
                    {group.items.map((item) => (
                      <DocumentEntry key={item.id} item={item} sourceLabel={sourceLabel} />
                    ))}
                  </ul>
                </section>
              ),
          )}
        </div>
      </div>
    </div>
  );
}
