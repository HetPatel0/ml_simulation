"use client";

import { useMemo, useState } from "react";
import { Input } from "@ui-sdk/react/input";
import { ParameterTable } from "@/components/articles/components/ParameterTable";
import type { Cheatsheet } from "@/lib/cheatsheets";

export function CheatsheetParams({ sheet }: { sheet: Cheatsheet }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sheet.params;
    return sheet.params.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.impact ?? "").toLowerCase().includes(q),
    );
  }, [sheet.params, query]);

  return (
    <div>
      <Input
        value={query}
        onValueChange={setQuery}
        placeholder="Filter params in this sheet…"
        aria-label="Filter params"
        className="max-w-sm"
      />
      <ParameterTable parameters={filtered} />
      {filtered.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-8 text-center">
          <span className="text-3xl" aria-hidden="true">
            🔍
          </span>
          <p className="text-sm font-medium text-foreground">
            No params match “{query}”
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="cursor-pointer rounded-full border border-border/70 px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            Clear filter
          </button>
        </div>
      )}
    </div>
  );
}
