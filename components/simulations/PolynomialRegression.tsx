"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import SimHeader from "./sim-header";
import { Slider } from "@/components/ui/slider";
import { useResponsiveCanvas } from "@/lib/use-responsive-canvas";
import { useSimColors, canvasPoint } from "@/lib/sim-theme";
import { exportCanvasSnapshot } from "@/lib/sim-export";
import {
  numberParam,
  pointListParam,
  useSimState,
} from "@/lib/hooks/use-sim-state";

const scale = 2.5;

interface Point {
  x: number;
  y: number;
}

const DEFAULT_POINTS: Point[] = Array.from({ length: 9 }, (_, i) => {
  const x = Math.round((-0.8 + i * 0.2) * 100) / 100;
  return { x, y: Math.round(Math.sin(x * 3) * 0.5 * 100) / 100 };
});

const SIM_SCHEMA = {
  points: pointListParam(DEFAULT_POINTS, {
    min: -1.5,
    max: 1.5,
    decimals: 2,
    maxPoints: 40,
  }),
  degree: numberParam(3, { min: 1, max: 10, int: true }),
};

export default function PolynomialRegression() {
  const { containerRef, canvasRef, size } = useResponsiveCanvas({
    maxWidth: 800,
    aspectRatio: 16 / 9,
  });

  const {
    state: sim,
    set: setSim,
    reset: resetSim,
    isDirty,
  } = useSimState(SIM_SCHEMA);
  const { points, degree } = sim;
  const setPoints = (v: Point[] | ((prev: Point[]) => Point[])) =>
    setSim("points", v);
  const setDegree = (v: number | ((prev: number) => number)) =>
    setSim("degree", v);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const dragRafRef = useRef<number>(0);
  const pendingDragRef = useRef<{ idx: number; x: number; y: number } | null>(null);
  const colors = useSimColors();

  useEffect(() => {
    return () => {
      if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current);
    };
  }, []);

  const width = size.width;
  const height = size.height;

  /* -------------------- Math -------------------- */
  const solve = useCallback((pts: Point[], deg: number): number[] => {
    if (pts.length === 0) return [];

    const M = deg + 1;
    const X: number[][] = [];
    const Y: number[] = [];

    pts.forEach((p) => {
      X.push(Array.from({ length: M }, (_, i) => Math.pow(p.x, i)));
      Y.push(p.y);
    });

    const transpose = (m: number[][]) => m[0].map((_, i) => m.map((r) => r[i]));
    const mult = (a: number[][], b: number[][]) =>
      a.map((r) =>
        b[0].map((_, j) => r.reduce((s, v, k) => s + v * b[k][j], 0)),
      );
    const multVec = (m: number[][], v: number[]) =>
      m.map((r) => r.reduce((s, v2, i) => s + v2 * v[i], 0));

    const XT = transpose(X);
    const A = mult(XT, X);
    const B = multVec(XT, Y);

    // Ridge stabilization
    for (let i = 0; i < M; i++) A[i][i] += 1e-5;

    // Gaussian Elimination
    const n = A.length;
    const Mtx = A.map((r, i) => [...r, B[i]]);

    for (let i = 0; i < n; i++) {
      let max = i;
      for (let k = i + 1; k < n; k++)
        if (Math.abs(Mtx[k][i]) > Math.abs(Mtx[max][i])) max = k;

      if (Math.abs(Mtx[max][i]) < 1e-12) return [];
      [Mtx[i], Mtx[max]] = [Mtx[max], Mtx[i]];

      for (let k = i + 1; k < n; k++) {
        const f = Mtx[k][i] / Mtx[i][i];
        for (let j = i; j <= n; j++) Mtx[k][j] -= f * Mtx[i][j];
      }
    }

    const res = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      let sum = 0;
      for (let j = i + 1; j < n; j++) sum += Mtx[i][j] * res[j];
      res[i] = (Mtx[i][n] - sum) / Mtx[i][i];
    }

    return res;
  }, []);

  /* -------------------- Derived model -------------------- */
  const maxDegree = Math.max(1, points.length - 1);
  const effectiveDegree = Math.min(degree, maxDegree);
  const coeffs = useMemo(
    () => solve(points, effectiveDegree),
    [points, effectiveDegree, solve],
  );

  /* -------------------- Drawing -------------------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const predict = (x: number, c: number[]) =>
      c.reduce((s, v, i) => s + v * Math.pow(x, i), 0);

    /* ---------- Background ---------- */
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    /* ---------- Axes ---------- */
    ctx.strokeStyle = colors.muted; // slate-400
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, height);
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.stroke();

    /* ---------- Polynomial Curve ---------- */
    if (coeffs.length) {
      ctx.strokeStyle = colors.primary; // blue-600
      ctx.lineWidth = 3;
      ctx.beginPath();

      let started = false;
      for (let px = 0; px <= width; px += 2) {
        const mx = (px - cx) / (width / scale);
        const my = predict(mx, coeffs);

        if (!isFinite(my) || Math.abs(my) > 5) {
          started = false;
          continue;
        }

        const py = cy - my * (height / scale);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    }

    /* ---------- Points + Residuals ---------- */
    points.forEach((p, i) => {
      const px = cx + p.x * (width / scale);
      const py = cy - p.y * (height / scale);

      const pred = predict(p.x, coeffs);
      const predPy = cy - pred * (height / scale);

      /* Residual line */
      ctx.strokeStyle = colors.subtle;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, predPy);
      ctx.stroke();

      /* Point */
      ctx.fillStyle = dragIdx === i ? colors.foreground : colors.destructive; // slate-800 / red-600
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();

      /* Outline for contrast */
      ctx.strokeStyle = colors.background; // white
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }, [points, coeffs, dragIdx, width, height, size, canvasRef, colors]);

  /* -------------------- Interaction -------------------- */
  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!;

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    const { x, y } = canvasPoint(canvas, clientX, clientY);

    return {
      x: (x - width / 2) / (width / scale),
      y: -(y - height / 2) / (height / scale),
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if ("button" in e && e.button === 2) return;

    const m = getCoords(e);
    let idx: number | null = null;
    let min = 0.1;

    points.forEach((p, i) => {
      const d = Math.hypot(p.x - m.x, p.y - m.y);
      if (d < min) {
        min = d;
        idx = i;
      }
    });

    if (idx !== null) setDragIdx(idx);
    else
      setPoints((p) => {
        setDragIdx(p.length);
        return [...p, m];
      });
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragIdx === null) return;
    const m = getCoords(e);
    pendingDragRef.current = {
      idx: dragIdx,
      x: Math.max(-1.5, Math.min(1.5, m.x)),
      y: Math.max(-1.5, Math.min(1.5, m.y)),
    };
    if (dragRafRef.current) return;
    dragRafRef.current = requestAnimationFrame(() => {
      dragRafRef.current = 0;
      const pending = pendingDragRef.current;
      pendingDragRef.current = null;
      if (!pending) return;
      setPoints((p) => {
        if (!p[pending.idx]) return p;
        const next = [...p];
        next[pending.idx] = { x: pending.x, y: pending.y };
        return next;
      });
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    const m = getCoords(e);
    setPoints((p) =>
      p.filter((pt) => Math.hypot(pt.x - m.x, pt.y - m.y) > 0.1),
    );
  };

  const reset = () => {
    resetSim();
  };

  /* -------------------- UI -------------------- */
  return (
    <div
      className="flex flex-col gap-6 mb-8 w-full max-w-5xl mx-auto"
      onMouseUp={() => setDragIdx(null)}
      onTouchEnd={() => setDragIdx(null)}
    >
      <SimHeader
        title={"Polynomial Curve Fitting"}
        subtitle={
          "How Polynomial Degrees Work and how it find perfect curve to fit accordingly "
        }
        isDirty={isDirty}
        onReset={resetSim}
        onExport={() =>
          exportCanvasSnapshot({
            canvas: canvasRef.current,
            title: "Polynomial Curve Fitting",
            filename: "polynomial-regression",
            colors,
            params: [
              { label: "degree", value: effectiveDegree },
              { label: "points", value: points.length },
            ],
          })
        }
      />
      <Card className="my-10">
        <CardHeader className="text-center ">
          <CardTitle>Polynomial Curve Fitting</CardTitle>
          <CardDescription>Drag points · Right-click to delete</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div ref={containerRef} className="w-full">
            <canvas
              ref={canvasRef}
              width={size.width}
              height={size.height}
              className="w-full bg-background rounded-lg cursor-crosshair touch-none border"
              onMouseDown={handleStart}
              onMouseMove={handleMove}
              onTouchStart={handleStart}
              onTouchMove={handleMove}
              onContextMenu={handleDelete}
            />
          </div>

          <Slider
            min={1}
            max={maxDegree}
            value={[effectiveDegree]}
            onValueChange={([val]) => setDegree(val)}
          />

          <div className="flex gap-2">
            <Button onClick={() => setDegree(Math.max(1, points.length - 1))}>
              Auto Fit
            </Button>
            <Button variant="secondary" onClick={reset}>
              Reset
            </Button>
            <Button variant="destructive" onClick={() => setPoints([])}>
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
