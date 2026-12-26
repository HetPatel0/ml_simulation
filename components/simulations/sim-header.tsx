"use client";

import { Camera, RotateCcw } from "lucide-react";
import { ContentTopBar } from "@/components/layout/content-topbar";
import type { ReactNode } from "react";

interface SimHeaderProps {
  title: string;
  subtitle: ReactNode;
  /** Export current visualization as a branded PNG snapshot. */
  onExport?: () => void;
  /** Disable the PNG button (e.g. while a 3D Plotly bundle is still loading). */
  exportDisabled?: boolean;
  /** Reset simulation parameters back to defaults. */
  onReset?: () => void;
  /** Show Reset button only when state differs from defaults. */
  isDirty?: boolean;
}

export default function SimHeader({
  title,
  subtitle,
  onExport,
  exportDisabled = false,
  onReset,
  isDirty = false,
}: SimHeaderProps) {
  const actions =
    onReset || onExport ? (
      <>
        {onReset && isDirty && (
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset simulation to defaults"
            title="Reset to defaults"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-medium text-muted-foreground shadow-xs transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto sm:px-3.5"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
        {onExport && (
          <button
            type="button"
            onClick={onExport}
            disabled={exportDisabled}
            aria-label="Download PNG snapshot"
            title="Download PNG snapshot"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-medium text-foreground shadow-xs transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-3.5"
          >
            <Camera className="h-4 w-4 text-primary" />
            <span className="hidden sm:inline">PNG</span>
          </button>
        )}
      </>
    ) : undefined;

  return (
    <ContentTopBar
      shareTitle={title}
      title={title}
      subtitle={subtitle}
      fallbackHref="/"
      includeQuery
      actions={actions}
    />
  );
}
