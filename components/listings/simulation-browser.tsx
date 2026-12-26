"use client";

import type { ReactNode } from "react";
import {
  ContentBrowser,
  type BrowserCategory,
  type BrowserItem,
} from "@/components/listings/content-browser";
import type { SimulationListing } from "@/lib/metadata";

export type Simulation = SimulationListing;

const CATEGORIES: BrowserCategory[] = [
  { value: "regression", title: "Regression" },
  { value: "classification", title: "Classification" },
  { value: "clustering", title: "Clustering" },
  { value: "testing", title: "Testing" },
  { value: "other", title: "Advanced & Experimental" },
];

const PLOTLY_SRC = "https://cdn.plot.ly/plotly-gl3d-2.27.0.min.js";
// 3D sims need the Plotly CDN bundle — preconnect on listing mount and
// preload on card hover so it's cached before navigation (perceived instant).
const PLOTLY_SIMS = new Set(["kernel-trick", "svr-kernel-lift"]);

function ensurePreconnect() {
  if (document.querySelector("link[data-plotly-preconnect]")) return;
  for (const rel of ["preconnect", "dns-prefetch"]) {
    const l = document.createElement("link");
    l.rel = rel;
    l.href = "https://cdn.plot.ly";
    if (rel === "preconnect") l.crossOrigin = "anonymous";
    l.dataset.plotlyPreconnect = "1";
    document.head.appendChild(l);
  }
}

function prefetchPlotly() {
  ensurePreconnect();
  if (document.querySelector("link[data-plotly-preload]")) return;
  const l = document.createElement("link");
  l.rel = "preload";
  l.as = "script";
  l.href = PLOTLY_SRC;
  l.dataset.plotlyPreload = "1";
  document.head.appendChild(l);
}

let hoverTimer: ReturnType<typeof setTimeout> | null = null;

function schedulePrefetchPlotly() {
  if (hoverTimer) clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => {
    hoverTimer = null;
    prefetchPlotly();
  }, 150);
}

function cancelPrefetchPlotly() {
  if (hoverTimer) {
    clearTimeout(hoverTimer);
    hoverTimer = null;
  }
}

function wrapCard(card: ReactNode, sim: BrowserItem) {
  // Short hover intent delay avoids downloading 1.6 MB Plotly on accidental sweeps.
  return PLOTLY_SIMS.has(sim.id) ? (
    <div
      key={sim.id}
      onMouseEnter={schedulePrefetchPlotly}
      onMouseLeave={cancelPrefetchPlotly}
    >
      {card}
    </div>
  ) : (
    <div key={sim.id}>{card}</div>
  );
}

export function SimulationBrowser({
  simulations,
}: {
  simulations: Simulation[];
}) {
  return (
    <ContentBrowser
      items={simulations}
      categories={CATEGORIES}
      searchNoun="simulations"
      emptyTitle="No simulations found"
      hrefFor={(s) => `/simulations/${s.id}`}
      cardVariant="simulation"
      eagerCategory="regression"
      wrapCard={wrapCard}
      onMount={ensurePreconnect}
    />
  );
}
