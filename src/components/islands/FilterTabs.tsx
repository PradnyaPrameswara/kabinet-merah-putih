import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { cn } from "cn";
import type { FilterOption } from "@/types";

interface FilterTabsProps {
  label: string;
  /* The first option is the unfiltered state. */
  options: [FilterOption, ...FilterOption[]];
  value: string;
  onChange: (value: string) => void;
  tone?: "navy" | "stone";
}

const ITEM_TONE = {
  navy: "text-slate-300 hover:text-white data-checked:text-white",
  stone: "text-muted-foreground hover:text-foreground data-checked:text-foreground",
};

export function FilterTabs({ label, options, value, onChange, tone = "navy" }: FilterTabsProps) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none]">
      <div className="mx-auto w-max px-5">
        <SegmentedControl
          aria-label={label}
          value={value}
          onValueChange={(next) => onChange(next ?? options[0].value)}
          className={cn("filter-tabs", tone === "stone" && "filter-tabs-light")}
        >
          <SegmentedControlIndicator />
          {options.map((option) => (
            <SegmentedControlItem
              key={option.value}
              value={option.value}
              className={cn(
                "caps flex min-h-14 cursor-pointer items-center px-5 whitespace-nowrap transition-colors duration-150 xl:px-7",
                ITEM_TONE[tone],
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
