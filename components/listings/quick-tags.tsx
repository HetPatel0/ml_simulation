"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";

/**
 * Quick tag pills rendered under the listing searchbar.
 * Clicking a tag fills the search query; clicking the active tag clears it.
 */
export function QuickTags({
  tags,
  activeQuery,
  onSelect,
  label = "Popular",
}: {
  tags: string[];
  activeQuery: string;
  onSelect: (tag: string | "") => void;
  label?: string;
}) {
  if (tags.length === 0) return null;
  const active = activeQuery.trim().toLowerCase();
  const activeTag = tags.find((tag) => tag.toLowerCase() === active) ?? "";

  return (
    <div className="mb-8 flex flex-wrap items-center gap-2 md:mb-10">
      <span className="text-xs font-medium tracking-wider text-muted-foreground">
        {label}:
      </span>
      <ToggleGroup
        value={activeTag ? [activeTag] : []}
        onValueChange={(value) => onSelect(value[0] ?? "")}
        aria-label="Quick searches"
        className="flex flex-wrap items-center gap-2"
      >
        {tags.map((tag) => (
          <Toggle
            key={tag}
            value={tag}
            className="inline-flex h-7 cursor-pointer items-center rounded-full border border-border/70 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground"
          >
            {tag}
          </Toggle>
        ))}
      </ToggleGroup>
    </div>
  );
}
