import { useSyncExternalStore } from "react";

/**
 * Shared canvas tokens for the 2D (and 3D) simulations.
 *
 * Defaults match the light-mode `--sim-*` CSS variables in `app/globals.css`.
 * Client simulations should call `useSimColors()` so canvases redraw in the
 * same frame when light/dark mode toggles.
 */
export const SIM_COLORS = {
  background: "#ffffff",
  foreground: "#1e293b", // slate-800
  grid: "#e2e8f0", // slate-200
  primary: "#2563eb", // blue-600
  destructive: "#ef4444", // red-500
  success: "#16a34a", // green-600
  muted: "#94a3b8", // slate-400
  subtle: "rgba(0, 0, 0, 0.15)",
} as const;

export type SimColors = {
  [K in keyof typeof SIM_COLORS]: string;
};

export const SIM_COLORS_DARK: SimColors = {
  background: "#09090b", // zinc-950
  foreground: "#e2e8f0", // slate-200
  grid: "#27272a", // zinc-800
  primary: "#3b82f6", // blue-500
  destructive: "#f87171", // red-400
  success: "#22c55e", // green-500
  muted: "#94a3b8", // slate-400
  subtle: "rgba(255, 255, 255, 0.18)",
};

const CSS_TOKEN_KEYS: Record<keyof SimColors, string> = {
  background: "--sim-background",
  foreground: "--sim-foreground",
  grid: "--sim-grid",
  primary: "--sim-primary",
  destructive: "--sim-destructive",
  success: "--sim-success",
  muted: "--sim-muted",
  subtle: "--sim-subtle",
};

const SERVER_SNAPSHOT: SimColors = { ...SIM_COLORS };
let cachedSnapshot: SimColors | null = null;
let sharedObserver: MutationObserver | null = null;
const listeners = new Set<() => void>();

/**
 * Reads live `--sim-*` CSS custom properties from `document.documentElement`,
 * falling back to `SIM_COLORS` or `SIM_COLORS_DARK`.
 */
export function getSimColors(): SimColors {
  if (typeof document === "undefined") return { ...SIM_COLORS };
  const root = document.documentElement;
  const isDark = root.classList.contains("dark");
  const fallback = isDark ? SIM_COLORS_DARK : SIM_COLORS;
  const styles = getComputedStyle(root);

  const resolved = { ...fallback };
  for (const [key, cssVar] of Object.entries(CSS_TOKEN_KEYS) as [
    keyof SimColors,
    string,
  ][]) {
    const val = styles.getPropertyValue(cssVar).trim();
    if (val) resolved[key] = val;
  }
  return resolved;
}

function getClientSnapshot(): SimColors {
  if (!cachedSnapshot) {
    cachedSnapshot = getSimColors();
  }
  return cachedSnapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof document !== "undefined" && !sharedObserver) {
    sharedObserver = new MutationObserver(() => {
      cachedSnapshot = getSimColors();
      listeners.forEach((cb) => cb());
    });
    sharedObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && sharedObserver) {
      sharedObserver.disconnect();
      sharedObserver = null;
      cachedSnapshot = null;
    }
  };
}

/**
 * Reactive canvas palette wired to the active `.dark` theme class and `--sim-*`
 * CSS tokens. Uses a single shared MutationObserver across all mounted sims.
 */
export function useSimColors(): SimColors {
  return useSyncExternalStore(subscribe, getClientSnapshot, () => SERVER_SNAPSHOT);
}

/**
 * Client coords → canvas pixels. Accounts for CSS stretching
 * (canvas is often w-full while its bitmap keeps fixed dimensions).
 * Domain mapping (pixels → data coords, Y flips) stays per-sim.
 */
export function canvasPoint(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height),
  };
}
