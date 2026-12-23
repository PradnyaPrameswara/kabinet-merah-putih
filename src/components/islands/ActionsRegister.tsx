import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { ArrowUpRightIcon } from "lucide-react";
import { useMemo, useState, type ChangeEvent } from "react";
import { Badge } from "@/components/ui/badge";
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

interface PillsProps {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

const ALL = "all";

function Pills({ label, options, value, onChange }: PillsProps) {
  return (
    <SegmentedControl
      aria-label={label}
      value={value}
      onValueChange={(next) => onChange(next ?? ALL)}
      className="flex w-max gap-1.5"
    >
      {options.map((option) => (
        <SegmentedControlItem
          key={option.value}
          value={option.value}
          className="flex min-h-10 cursor-pointer items-center rounded-sm border border-input px-3.5 text-sm whitespace-nowrap transition-colors duration-150 hover:bg-secondary data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground"
        >
          <span className={/^\d+$/.test(option.value) ? "font-mono" : undefined}>{option.label}</span>
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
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
      <div className="z-30 border-b bg-card lg:sticky lg:top-(--header-height)">
        <div className="container-wide flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:gap-6">
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
            <Pills
              label={labels.filter}
              options={[{ value: ALL, label: labels.all }, ...categories]}
              value={category}
              onChange={setCategory}
            />
          </div>
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0 lg:border-l lg:pl-6">
            <Pills
              label={page.year}
              options={[{ value: ALL, label: page.allYears }, ...years.map((value) => ({ value, label: value }))]}
              value={year}
              onChange={setYear}
            />
          </div>
          <Input
            type="search"
            value={query}
            onChange={handleQuery}
            aria-label={page.search}
            placeholder={page.search}
            className="h-10 text-base shadow-none lg:ml-auto lg:w-72"
          />
          <p aria-live="polite" className="text-sm whitespace-nowrap text-muted-foreground">
            {visible.length} {labels.shown}
          </p>
        </div>
      </div>

      <div className="container-wide py-8 lg:py-12">
        {visible.length === 0 ? (
          <p className="py-16 text-lg text-muted-foreground">{page.empty}</p>
        ) : (
          <table className="w-full border-collapse text-left max-md:block">
            <caption className="sr-only">{page.title}</caption>
            <thead className="max-md:sr-only">
              <tr className="caps border-b-2 border-foreground text-muted-foreground">
                <th scope="col" className="w-32 py-3 pr-4 font-medium">
                  {page.columns.number}
                </th>
                <th scope="col" className="w-48 py-3 pr-4 font-medium">
                  {page.columns.date}
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  {page.columns.title}
                </th>
                <th scope="col" className="w-52 py-3 pr-4 font-medium max-lg:w-28">
                  {page.columns.type}
                </th>
                <th scope="col" className="w-36 py-3 text-right font-medium">
                  {page.columns.source}
                </th>
              </tr>
            </thead>
            <tbody className="max-md:block max-md:border-t-2 max-md:border-foreground">
              {visible.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-300 align-baseline transition-colors duration-150 hover:bg-card max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-4 max-md:gap-y-2 max-md:py-5"
                >
                  <th scope="row" className="font-mono text-lg font-normal md:py-5 md:pr-4">
                    {item.number}
                  </th>
                  <td className="font-mono text-sm text-muted-foreground max-md:text-right md:pr-4">
                    <time dateTime={item.isoDate}>{item.date}</time>
                  </td>
                  <td className="max-md:col-span-2 md:py-5 md:pr-8">
                    <a href={item.href} className="headline-link font-serif text-item">
                      {item.title.replace(/^[^:]+: /, "")}
                    </a>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                  </td>
                  <td className="md:pr-4">
                    <Badge variant="secondary" className="shrink whitespace-normal">
                      {item.categoryLabel}
                    </Badge>
                  </td>
                  <td className="text-right">
                    <a
                      href={item.sourceUrl}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm underline underline-offset-4"
                    >
                      {item.sourceName}
                      <ArrowUpRightIcon aria-hidden="true" className="size-4" />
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
