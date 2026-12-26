"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export const SIM_FLUSH_URL_EVENT = "sim:flush-url";

/**
 * Codec describing how one simulation parameter is validated, parsed from
 * URL query strings, serialized back into a compact string, and compared
 * against its default value.
 */
export interface SimParamCodec<T> {
  defaultValue: T;
  parse: (raw: string) => T | undefined;
  serialize: (value: T) => string;
  isEqual?: (a: T, b: T) => boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SimSchema = Record<string, SimParamCodec<any>>;

export type SimValues<S extends SimSchema> = {
  [K in keyof S]: S[K] extends SimParamCodec<infer V> ? V : never;
};

function defaultEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a === "object" && typeof b === "object" && a !== null && b !== null) {
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!defaultEqual(a[i], b[i])) return false;
      }
      return true;
    }
    if (Array.isArray(a) || Array.isArray(b)) return false;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const k of keysA) {
      if (
        !Object.prototype.hasOwnProperty.call(b, k) ||
        !defaultEqual(
          (a as Record<string, unknown>)[k],
          (b as Record<string, unknown>)[k],
        )
      ) {
        return false;
      }
    }
    return true;
  }
  return false;
}

function roundTo(n: number, decimals: number): number {
  const f = 10 ** decimals;
  const rounded = Math.round(n * f) / f;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function formatNumber(n: number, decimals: number): string {
  const r = roundTo(n, decimals);
  return String(r);
}

export function numberParam(
  defaultValue: number,
  options?: { min?: number; max?: number; decimals?: number; int?: boolean },
): SimParamCodec<number> {
  const decimals = options?.int ? 0 : (options?.decimals ?? 3);
  const clamp = (v: number) => {
    let out = options?.int ? Math.round(v) : v;
    if (options?.min !== undefined) out = Math.max(options.min, out);
    if (options?.max !== undefined) out = Math.min(options.max, out);
    return roundTo(out, decimals);
  };

  return {
    defaultValue,
    parse: (raw) => {
      const n = Number(raw);
      if (!Number.isFinite(n)) return undefined;
      return clamp(n);
    },
    serialize: (v) => formatNumber(v, decimals),
    isEqual: (a, b) => roundTo(a, decimals) === roundTo(b, decimals),
  };
}

export function boolParam(defaultValue: boolean): SimParamCodec<boolean> {
  return {
    defaultValue,
    parse: (raw) => {
      const v = raw.trim().toLowerCase();
      if (v === "1" || v === "true") return true;
      if (v === "0" || v === "false") return false;
      return undefined;
    },
    serialize: (v) => (v ? "1" : "0"),
  };
}

export function enumParam<const T extends readonly (string | number)[]>(
  defaultValue: T[number],
  allowed: T,
): SimParamCodec<T[number]> {
  return {
    defaultValue,
    parse: (raw) => {
      for (const candidate of allowed) {
        if (String(candidate) === raw) return candidate;
      }
      return undefined;
    },
    serialize: (v) => String(v),
  };
}

export function stringListParam(
  defaultValue: string[],
  allowed: readonly string[],
  options?: { maxItems?: number },
): SimParamCodec<string[]> {
  const allowedSet = new Set(allowed);
  const maxItems = options?.maxItems ?? allowed.length;

  return {
    defaultValue,
    parse: (raw) => {
      if (raw === "") return [];
      const seen = new Set<string>();
      const out: string[] = [];
      for (const item of raw.split(",")) {
        const trimmed = item.trim();
        if (!trimmed || !allowedSet.has(trimmed) || seen.has(trimmed)) continue;
        seen.add(trimmed);
        out.push(trimmed);
        if (out.length >= maxItems) break;
      }
      return out;
    },
    serialize: (v) => v.join(","),
    isEqual: (a, b) => {
      if (a.length !== b.length) return false;
      const sb = new Set(b);
      return a.every((x) => sb.has(x));
    },
  };
}

export type Point2D = { x: number; y: number };

export function pointParam(
  defaultValue: Point2D | null,
  options?: { min?: number; max?: number; decimals?: number },
): SimParamCodec<Point2D | null> {
  const decimals = options?.decimals ?? 2;
  const min = options?.min ?? -1000;
  const max = options?.max ?? 1000;

  const parsePair = (raw: string): Point2D | undefined => {
    const parts = raw.split(",");
    if (parts.length !== 2) return undefined;
    const x = Number(parts[0]);
    const y = Number(parts[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return undefined;
    return {
      x: roundTo(Math.min(max, Math.max(min, x)), decimals),
      y: roundTo(Math.min(max, Math.max(min, y)), decimals),
    };
  };

  return {
    defaultValue,
    parse: (raw) => {
      if (raw === "" || raw === "none") return null;
      return parsePair(raw);
    },
    serialize: (v) =>
      v === null ? "none" : `${formatNumber(v.x, decimals)},${formatNumber(v.y, decimals)}`,
    isEqual: (a, b) => {
      if (a === null || b === null) return a === b;
      return (
        roundTo(a.x, decimals) === roundTo(b.x, decimals) &&
        roundTo(a.y, decimals) === roundTo(b.y, decimals)
      );
    },
  };
}

export function pointListParam(
  defaultValue: Point2D[],
  options?: { min?: number; max?: number; decimals?: number; maxPoints?: number },
): SimParamCodec<Point2D[]> {
  const decimals = options?.decimals ?? 2;
  const min = options?.min ?? -1000;
  const max = options?.max ?? 1000;
  const maxPoints = options?.maxPoints ?? 60;

  return {
    defaultValue,
    parse: (raw) => {
      if (raw === "") return [];
      const out: Point2D[] = [];
      for (const chunk of raw.split(";")) {
        const parts = chunk.split(",");
        if (parts.length !== 2) return undefined;
        const x = Number(parts[0]);
        const y = Number(parts[1]);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return undefined;
        out.push({
          x: roundTo(Math.min(max, Math.max(min, x)), decimals),
          y: roundTo(Math.min(max, Math.max(min, y)), decimals),
        });
        if (out.length >= maxPoints) break;
      }
      return out;
    },
    serialize: (v) =>
      v
        .slice(0, maxPoints)
        .map((p) => `${formatNumber(p.x, decimals)},${formatNumber(p.y, decimals)}`)
        .join(";"),
    isEqual: (a, b) => {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (
          roundTo(a[i].x, decimals) !== roundTo(b[i].x, decimals) ||
          roundTo(a[i].y, decimals) !== roundTo(b[i].y, decimals)
        ) {
          return false;
        }
      }
      return true;
    },
  };
}

export function customParam<T>(codec: SimParamCodec<T>): SimParamCodec<T> {
  return codec;
}

function getDefaults<S extends SimSchema>(schema: S): SimValues<S> {
  const out = {} as SimValues<S>;
  for (const key of Object.keys(schema) as (keyof S)[]) {
    out[key] = schema[key].defaultValue as SimValues<S>[keyof S];
  }
  return out;
}

function parseFromSearch<S extends SimSchema>(
  schema: S,
  search: string,
): { values: SimValues<S>; hasAny: boolean } {
  const params = new URLSearchParams(search);
  const values = getDefaults(schema);
  let hasAny = false;

  for (const key of Object.keys(schema) as (keyof S)[]) {
    const raw = params.get(String(key));
    if (raw === null) continue;
    const parsed = schema[key].parse(raw);
    if (parsed === undefined) continue;
    values[key] = parsed as SimValues<S>[keyof S];
    hasAny = true;
  }

  return { values, hasAny };
}

function buildNextUrl<S extends SimSchema>(
  schema: S,
  values: SimValues<S>,
  currentHref: string,
): string {
  const url = new URL(currentHref);
  for (const key of Object.keys(schema) as (keyof S)[]) {
    const codec = schema[key];
    const value = values[key];
    const eq = codec.isEqual ?? defaultEqual;
    if (eq(value, codec.defaultValue)) {
      url.searchParams.delete(String(key));
    } else {
      url.searchParams.set(String(key), codec.serialize(value));
    }
  }
  const search = url.searchParams.toString();
  return `${url.pathname}${search ? `?${search}` : ""}${url.hash}`;
}

/**
 * SSR-safe hook that mirrors simulation parameters into URL query params.
 *
 * - Initializes with defaults on SSR and initial render (no hydration mismatch,
 *   no `<Suspense>` requirement on statically generated routes).
 * - Hydrates once from `window.location.search` on mount, ignoring invalid values.
 * - Debounces `history.replaceState` writes so dragging sliders never hits
 *   browser rate limits, while listening for `SIM_FLUSH_URL_EVENT` so clicking
 *   Share always copies the exact live state.
 */
export function useSimState<S extends SimSchema>(
  schema: S,
  options?: { debounceMs?: number },
) {
  const debounceMs = options?.debounceMs ?? 150;
  const schemaRef = useRef(schema);
  schemaRef.current = schema;

  const [state, setState] = useState<SimValues<S>>(() => getDefaults(schema));

  const stateRef = useRef(state);
  stateRef.current = state;
  const hydratedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const writeUrlNow = useCallback(() => {
    if (typeof window === "undefined" || !hydratedRef.current) return;
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const next = buildNextUrl(schemaRef.current, stateRef.current, window.location.href);
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, []);

  // Hydrate once on mount without triggering an extra render when URL has no params.
  useEffect(() => {
    const { values, hasAny } = parseFromSearch(schemaRef.current, window.location.search);
    hydratedRef.current = true;
    if (hasAny) {
      stateRef.current = values;
      setState(values);
    }
  }, []);

  // Flush pending URL updates when Share dispatches `sim:flush-url` or page hides.
  useEffect(() => {
    const onFlush = () => writeUrlNow();
    window.addEventListener(SIM_FLUSH_URL_EVENT, onFlush);
    window.addEventListener("pagehide", onFlush);
    return () => {
      window.removeEventListener(SIM_FLUSH_URL_EVENT, onFlush);
      window.removeEventListener("pagehide", onFlush);
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [writeUrlNow]);

  // Debounced sync of non-default values into the address bar.
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(writeUrlNow, debounceMs);
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state, debounceMs, writeUrlNow]);

  const set = useCallback(
    <K extends keyof S>(
      key: K,
      value:
        | SimValues<S>[K]
        | ((prev: SimValues<S>[K]) => SimValues<S>[K]),
    ) => {
      setState((prev) => {
        const nextVal =
          typeof value === "function"
            ? (value as (p: SimValues<S>[K]) => SimValues<S>[K])(prev[key])
            : value;
        if (Object.is(prev[key], nextVal)) return prev;
        return { ...prev, [key]: nextVal };
      });
    },
    [],
  );

  const patch = useCallback((partial: Partial<SimValues<S>>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  const reset = useCallback(() => {
    const defaults = getDefaults(schemaRef.current);
    stateRef.current = defaults;
    setState(defaults);
    if (typeof window !== "undefined" && hydratedRef.current) {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const next = buildNextUrl(schemaRef.current, defaults, window.location.href);
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next !== current) {
        window.history.replaceState(window.history.state, "", next);
      }
    }
  }, []);

  const isDirty = useMemo(() => {
    const s = schemaRef.current;
    for (const key of Object.keys(s) as (keyof S)[]) {
      const eq = s[key].isEqual ?? defaultEqual;
      if (!eq(state[key], s[key].defaultValue)) return true;
    }
    return false;
  }, [state]);

  return { state, set, patch, reset, isDirty, flushUrl: writeUrlNow };
}
