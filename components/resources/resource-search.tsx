"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Search, X } from "lucide-react";
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox";

export type ResourceSearchItem = {
  value: string;
  label: string;
  keywords: string[];
  href: string;
  phase: string;
};

export function ResourceSearch({ items }: { items: ResourceSearchItem[] }) {
  const router = useRouter();
  const byValue = useMemo(
    () => new Map(items.map((item) => [item.value, item])),
    [items],
  );

  return (
    <Combobox
      items={items}
      autoHighlight
      itemToLabel={(value) => byValue.get(value)?.label ?? value}
      onValueChange={(value) => {
        const item = value ? byValue.get(value) : undefined;
        if (item) router.push(item.href);
      }}
    >
      <ComboboxLabel className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        Find a lesson
      </ComboboxLabel>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 z-1 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        />
        <ComboboxInput
          placeholder="Search all lessons…"
          className="h-11 w-full rounded-full border-2 border-border bg-background pl-10 pr-20 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-0.5">
          <ComboboxClear
            aria-label="Clear lesson search"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </ComboboxClear>
          <ComboboxTrigger
            aria-label="Browse all lessons"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </ComboboxTrigger>
        </div>
      </div>

      <ComboboxContent className="z-50 mt-2 w-(--anchor-width) overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-xl">
        <ComboboxEmpty className="px-3 py-8 text-center text-sm text-muted-foreground">
          <span className="block text-3xl" aria-hidden="true">
            🔍
          </span>
          <span className="mt-2 block font-medium text-foreground">
            No lessons match that search
          </span>
          <span className="mt-1 block text-xs">
            Try a phase name, a lesson topic, or a shorter term.
          </span>
        </ComboboxEmpty>
        <ComboboxList
          data-lenis-prevent
          className="max-h-80 overflow-y-auto overscroll-contain"
        >
          {(state) =>
            (state.items as { value: string; label: string }[]).map((entry) => {
              const item = byValue.get(entry.value);
              return (
                <ComboboxItem
                  key={entry.value}
                  value={entry.value}
                  label={entry.label}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-sm text-foreground data-highlighted:bg-muted"
                >
                  <ComboboxItemText className="font-medium" />
                  {item && (
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {item.phase}
                    </span>
                  )}
                </ComboboxItem>
              );
            })
          }
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
