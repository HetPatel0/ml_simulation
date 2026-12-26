"use client";

import { getSimColors, type SimColors } from "@/lib/sim-theme";
import { notify } from "@/lib/toast";

export type ParamEntry = {
  label: string;
  value: string | number | boolean;
};

export type ExportSnapshotOptions = {
  /** Simulation display title stamped onto the snapshot header. */
  title: string;
  /** Optional download filename slug (defaults to slugified title). */
  filename?: string;
  /** Active parameters rendered in the snapshot footer legend. */
  params?: ParamEntry[];
  /** Live simulation colors for theme-aware framing. */
  colors?: SimColors;
};

export interface CanvasSnapshotOptions extends ExportSnapshotOptions {
  canvas: HTMLCanvasElement | null;
}

export interface PlotlySnapshotOptions extends ExportSnapshotOptions {
  element: HTMLElement | null;
  plotly?: {
    toImage: (
      el: HTMLElement,
      opts: { format: "png"; width: number; height: number; scale?: number },
    ) => Promise<string>;
  };
}

function slugifyFilename(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "simulation"
  );
}

function formatParamsLegend(params?: ParamEntry[]): string {
  if (!params || params.length === 0) return "";
  return params
    .map((p) => {
      const v = typeof p.value === "boolean" ? (p.value ? "on" : "off") : String(p.value);
      return `${p.label}: ${v}`;
    })
    .join("  ·  ");
}

function triggerDownload(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function canvasToDownload(offscreen: HTMLCanvasElement, filename: string) {
  if (typeof offscreen.toBlob === "function") {
    offscreen.toBlob((blob) => {
      if (!blob) {
        triggerDownload(offscreen.toDataURL("image/png"), filename);
        return;
      }
      const objectUrl = URL.createObjectURL(blob);
      triggerDownload(objectUrl, filename);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    }, "image/png");
  } else {
    triggerDownload(offscreen.toDataURL("image/png"), filename);
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function composeBrandedCard(
  source: HTMLCanvasElement | HTMLImageElement,
  sourceWidth: number,
  sourceHeight: number,
  options: ExportSnapshotOptions,
): HTMLCanvasElement {
  const colors = options.colors ?? getSimColors();
  const scale = 2;
  const targetPlotW = 960;
  const aspect = sourceWidth > 0 && sourceHeight > 0 ? sourceHeight / sourceWidth : 0.75;
  const plotW = targetPlotW;
  const plotH = Math.round(targetPlotW * aspect);

  const padX = 40;
  const headerH = 72;
  const legend = formatParamsLegend(options.params);
  const footerH = legend ? 68 : 44;

  const totalW = plotW + padX * 2;
  const totalH = headerH + plotH + footerH;

  const out = document.createElement("canvas");
  out.width = totalW * scale;
  out.height = totalH * scale;
  const ctx = out.getContext("2d");
  if (!ctx) return out;
  ctx.scale(scale, scale);

  // Outer card background
  ctx.fillStyle = colors.background;
  ctx.fillRect(0, 0, totalW, totalH);

  // Header: title on left, subtle brand mark on right
  ctx.textBaseline = "middle";
  ctx.fillStyle = colors.foreground;
  ctx.font = "700 22px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(options.title, padX, headerH / 2);

  ctx.fillStyle = colors.muted;
  ctx.font = "600 13px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("ML Simulations", totalW - padX, headerH / 2);

  // Framed plot area
  drawRoundedRect(ctx, padX, headerH, plotW, plotH, 12);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = colors.background;
  ctx.fillRect(padX, headerH, plotW, plotH);
  ctx.drawImage(source, padX, headerH, plotW, plotH);
  ctx.restore();

  drawRoundedRect(ctx, padX, headerH, plotW, plotH, 12);
  ctx.strokeStyle = colors.grid;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Footer: active parameters + watermark domain
  const host =
    typeof window !== "undefined" ? window.location.host : "mlsimulation.vercel.app";
  ctx.textBaseline = "middle";
  ctx.font = "500 12.5px ui-monospace, SFMono-Regular, Menlo, monospace";

  if (legend) {
    ctx.fillStyle = colors.foreground;
    ctx.textAlign = "left";
    const maxLegendW = plotW - 180;
    let text = legend;
    if (ctx.measureText(text).width > maxLegendW) {
      while (text.length > 10 && ctx.measureText(`${text}…`).width > maxLegendW) {
        text = text.slice(0, -1);
      }
      text = `${text.trimEnd()}…`;
    }
    ctx.fillText(text, padX, headerH + plotH + footerH / 2);
  }

  ctx.fillStyle = colors.muted;
  ctx.textAlign = "right";
  ctx.font = "500 12px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.fillText(host, totalW - padX, headerH + plotH + footerH / 2);

  return out;
}

/**
 * Exports an HTML5 `<canvas>` simulation wrapped in a clean branded PNG
 * containing the simulation title and active parameters.
 */
export function exportCanvasSnapshot(options: CanvasSnapshotOptions): boolean {
  const { canvas, title, filename } = options;
  if (!canvas) {
    notify("error", "Could not capture simulation image.");
    return false;
  }

  try {
    const offscreen = composeBrandedCard(canvas, canvas.width, canvas.height, options);
    const outName = `${filename ?? slugifyFilename(title)}.png`;
    canvasToDownload(offscreen, outName);
    notify("success", "Snapshot downloaded", { description: outName });
    return true;
  } catch {
    notify("error", "Could not export snapshot.");
    return false;
  }
}

/**
 * Exports a Plotly 3D simulation wrapped in the same branded PNG card.
 */
export async function exportPlotlySnapshot(
  options: PlotlySnapshotOptions,
): Promise<boolean> {
  const { element, plotly, title, filename } = options;
  if (!element || !plotly) {
    notify("error", "Wait for the 3D view to finish loading before exporting.");
    return false;
  }

  const outName = `${filename ?? slugifyFilename(title)}.png`;
  try {
    const dataUrl = await plotly.toImage(element, {
      format: "png",
      width: 1200,
      height: 750,
      scale: 2,
    });

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = dataUrl;
    });

    const offscreen = composeBrandedCard(img, img.naturalWidth, img.naturalHeight, options);
    canvasToDownload(offscreen, outName);
    notify("success", "Snapshot downloaded", { description: outName });
    return true;
  } catch {
    notify("error", "Could not export 3D snapshot.");
    return false;
  }
}
