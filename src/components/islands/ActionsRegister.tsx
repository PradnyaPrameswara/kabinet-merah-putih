import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { cn } from "cn";
import { useMemo, useState, type ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";
import type { DocumentItem, FilterOption } from "@/types";

interface ActionsRegisterProps {
  items: DocumentItem[];
  categories: FilterOption[];
  years: string[];
  labels: UiStrings["archive"];
  page: UiStrings["pages"]["actions"];
}

interface FilterTabsProps {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  itemClassName: string;
}

const ALL = "all";

function FilterTabs({ label, options, value, onChange, className, itemClassName }: FilterTabsProps) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none]">
      <div className="mx-auto w-max px-5">
        <SegmentedControl
          aria-label={label}
          value={value}
          onValueChange={(next) => onChange(next ?? ALL)}
          className={cn("filter-tabs", className)}
        >
          <SegmentedControlIndicator />
          {options.map((option) => (
            <SegmentedControlItem
              key={option.value}
              value={option.value}
              className={cn(
                "caps flex min-h-14 cursor-pointer items-center px-5 whitespace-nowrap transition-colors duration-150 xl:px-7",
                itemClassName,
              )}
            >
              {option.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    </div>
  );
}

export function ActionsRegister({ items, categories, years, labels, page }: ActionsRegisterProps) {
  const [category, setCategory] = useState<string>(ALL);
  const [year, setYear] = useState<string>(ALL);
  const [query, setQuery] = useState<string>("");

  const visible = useMemo<DocumentItem[]>(() => {
    const term = query.trim().toLowerCase();

    return items.filter(
      (item) =>
        (category === ALL || item.category === category) &&
        (year === ALL || item.year === year) &&
        `${item.title} ${item.summary} ${item.number ?? ""}`.toLowerCase().includes(term),
    );
  }, [items, category, year, query]);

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
            aria-label={page.search}
            placeholder={page.search}
            className="mx-auto mt-10 h-16 max-w-[30rem] border-0 bg-slate-200 px-5 text-base text-foreground shadow-none placeholder:text-slate-600"
          />
        </div>
        <div className="mt-10">
          <FilterTabs
            label={labels.filter}
            options={[{ value: ALL, label: labels.all }, ...categories]}
            value={category}
            onChange={setCategory}
            itemClassName="text-slate-300 hover:text-white data-checked:text-white"
          />
        </div>
      </div>
      <div className="bg-secondary">
        <FilterTabs
          label={page.year}
          options={[{ value: ALL, label: page.allYears }, ...years.map((value) => ({ value, label: value }))]}
          value={year}
          onChange={setYear}
          className="filter-tabs-light"
          itemClassName="text-muted-foreground hover:text-foreground data-checked:text-foreground"
        />
      </div>

      <div className="container-page py-16 lg:py-24">
        <p aria-live="polite" className="sr-only">
          {visible.length} {labels.shown}
        </p>
        {visible.length === 0 ? (
          <p className="measure py-12 text-lg text-muted-foreground">{page.empty}</p>
        ) : (
          <table className="w-full border-collapse text-left max-md:block">
            <caption className="sr-only">{page.title}</caption>
            <thead className="max-md:sr-only">
              <tr className="text-sm text-muted-foreground">
                <th scope="col" className="w-32 pr-4 pb-4 font-normal">
                  {page.columns.number}
                </th>
                <th scope="col" className="pr-4 pb-4 font-normal">
                  {page.columns.title}
                </th>
                <th scope="col" className="w-44 pr-4 pb-4 font-normal">
                  {page.columns.type}
                </th>
                <th scope="col" className="w-44 pr-4 pb-4 font-normal">
                  {page.columns.date}
                </th>
                <th scope="col" className="w-36 pb-4 font-normal">
                  {page.columns.source}
                </th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {visible.map((item) => (
                <tr
                  key={item.id}
                  className="border-t align-baseline text-sm text-muted-foreground max-md:flex max-md:flex-wrap max-md:gap-x-4 max-md:gap-y-2 max-md:py-6 max-md:first:border-t-0 max-md:first:pt-0"
                >
                  <th scope="row" className="font-mono text-base font-normal text-foreground max-md:w-full md:py-6 md:pr-4">
                    {item.number}
                  </th>
                  <td className="max-md:w-full md:py-6 md:pr-10">
                    <a href={item.href} className="headline-link font-serif text-item text-foreground">
                      {item.title.replace(/^[^:]+: /, "")}
                    </a>
                    <p className="mt-1.5 text-base leading-relaxed">{item.summary}</p>
                  </td>
                  <td className="max-md:py-2 md:pr-4">{item.categoryLabel}</td>
                  <td className="max-md:py-2 md:pr-4">
                    <time dateTime={item.isoDate}>{item.date}</time>
                  </td>
                  <td>
                    <a href={item.sourceUrl} className="inline-block py-2 text-foreground underline underline-offset-4">
                      {item.sourceName}
                      <span className="sr-only">: {item.title}</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
