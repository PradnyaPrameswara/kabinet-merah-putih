import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "cn";
import type { PriorityPanel } from "@/types";

interface PriorityTabsProps {
  panels: PriorityPanel[];
  label: string;
  sourceLabel: string;
}

const cropClass: Record<PriorityPanel["crop"], string> = {
  top: "object-[50%_12%]",
  center: "object-center",
};

export function PriorityTabs({ panels, label, sourceLabel }: PriorityTabsProps) {
  return (
    <Tabs defaultValue={panels[0]?.id} className="gap-0">
      <div className="overflow-x-auto [scrollbar-width:none]">
        <TabsList
          variant="line"
          aria-label={label}
          className="mx-auto flex h-auto w-max gap-8 px-5 py-0 group-data-[orientation=horizontal]/tabs:h-auto md:px-10"
        >
          {panels.map((panel) => (
            <TabsTrigger
              key={panel.id}
              value={panel.id}
              className="caps min-h-12 flex-none px-0 text-xs text-muted-foreground transition-colors after:bg-crimson group-data-[orientation=horizontal]/tabs:after:bottom-0"
            >
              {panel.tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {panels.map((panel) => (
        <TabsContent
          key={panel.id}
          value={panel.id}
          className="transition-opacity duration-150 starting:opacity-0"
        >
          <div className="relative flex h-[26rem] items-end bg-primary text-white lg:h-[31.25rem]">
            <img
              src={panel.image.src}
              srcSet={panel.image.srcSet}
              sizes="(max-width: 40rem) 160vw, 100vw"
              width={panel.image.width}
              height={panel.image.height}
              alt={panel.image.alt}
              loading="lazy"
              decoding="async"
              className={cn("absolute inset-0 size-full object-cover", cropClass[panel.crop])}
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/40 via-45% to-transparent" />
            <div className="container-page relative pb-10">
              <h3 className="max-w-3xl font-serif text-title">{panel.heading}</h3>
            </div>
          </div>
          <div className="container-page grid gap-10 py-14 lg:grid-cols-3 lg:gap-14 lg:py-16">
            <p className="text-lg leading-relaxed text-slate-700">{panel.summary}</p>
            <ul className="divide-y border-y">
              {panel.points.map((point) => (
                <li key={point} className="py-3">
                  {point}
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-2 gap-6">
              {panel.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {metric.label}.{" "}
                    <a href={metric.sourceUrl} className="whitespace-nowrap underline underline-offset-4">
                      {sourceLabel}
                    </a>
                  </dt>
                  <dd className="text-3xl tracking-tight text-crimson tabular-nums">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
