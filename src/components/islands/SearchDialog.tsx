import { SearchIcon } from "lucide-react";
import { useMemo, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";
import type { SearchEntry } from "@/types";

interface SearchDialogProps {
  entries: SearchEntry[];
  labels: UiStrings["search"];
  closeLabel: string;
}

const MAX_RESULTS = 6;

export function SearchDialog({ entries, labels, closeLabel }: SearchDialogProps) {
  const [query, setQuery] = useState<string>("");

  const results = useMemo<SearchEntry[]>(() => {
    const term = query.trim().toLowerCase();

    if (!term) return [];

    return entries.filter((entry) => `${entry.title} ${entry.kind} ${entry.text ?? ""}`.toLowerCase().includes(term));
  }, [entries, query]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => setQuery(event.target.value);

  const handleOpenChange = (open: boolean): void => {
    if (!open) setQuery("");
  };

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          aria-label={labels.open}
          className="caps h-11 px-2 text-xs hover:bg-transparent hover:text-current has-[>svg]:px-2"
        >
          <span className="hidden sm:inline">{labels.open}</span>
          <SearchIcon className="size-5" />
        </Button>
      </DialogTrigger>
      <DialogContent closeLabel={closeLabel} className="top-24 translate-y-0 sm:max-w-2xl">
        <DialogHeader className="text-left">
          <DialogTitle className="font-sans text-2xl font-normal tracking-tight">{labels.title}</DialogTitle>
          <DialogDescription aria-live="polite">
            {query.trim() ? `${results.length} ${labels.count}` : labels.placeholder}
          </DialogDescription>
        </DialogHeader>
        <Input
          type="search"
          value={query}
          onChange={handleChange}
          aria-label={labels.title}
          className="h-12 text-base"
        />
        {query.trim() !== "" && results.length === 0 && (
          <p className="py-4 text-muted-foreground">{labels.empty}</p>
        )}
        {results.length > 0 && (
          <ul className="divide-y border-t">
            {results.slice(0, MAX_RESULTS).map((entry) => (
              <li key={entry.href}>
                <DialogClose asChild>
                  <a href={entry.href} className="group block py-3">
                    <span className="block text-xs text-muted-foreground">{entry.kind}</span>
                    <span className="headline-link text-lg tracking-tight">{entry.title}</span>
                  </a>
                </DialogClose>
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}
