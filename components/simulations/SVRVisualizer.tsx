/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useCallback, useRef } from "react";
import { useResponsiveCanvas } from "@/lib/use-responsive-canvas";
import { exportCanvasSnapshot } from "@/lib/sim-export";
import {
  enumParam,
  numberParam,
  useSimState,
} from "@/lib/hooks/use-sim-state";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import SimHeader from "./sim-header";
import { useSimColors } from "@/lib/sim-theme";

type KernelType = "rbf" | "poly" | "linear";

type Point = {
  x: number;
  y: number;
};

const KERNELS = ["rbf", "poly", "linear"] as const;

const SIM_SCHEMA = {
  kernel: enumParam<readonly KernelType[]>("rbf", KERNELS),
  gamma: numberParam(3, { min: 0.1, max: 10, decimals: 2 }),
  degree: numberParam(2, { min: 2, max: 5, int: true }),
  coeff: numberParam(1, { min: 0, max: 5, decimals: 2 }),
  epsilon: numberParam(0.1, { min: 0.01, max: 0.5, decimals: 2 }),
  C: numberParam(10, { min: 1, max: 100, decimals: 1 }),
  lr: numberParam(0.01, { min: 0.001, max: 0.1, decimals: 3 }),
};

export default function SVRVisualizer() {
  const { containerRef, canvasRef, size } = useResponsiveCanvas({
    maxWidth: 700,
    aspectRatio: 16 / 10,
    minHeight: 320,
  });
  const colors = useSimColors();

  /* ---------- Persistent model state ---------- */
  const pointsRef = useRef<Point[]>([]);
  const alphasRef = useRef<number[]>([]);
  const biasRef = useRef(0);

  /* ---------- UI state ---------- */
  const {
    state: sim,
    set: setSim,
    reset: resetSim,
    isDirty,
  } = useSimState(SIM_SCHEMA);
  const { kernel, gamma, degree, coeff, epsilon, C, lr } = sim;
  const setKernel = (v: KernelType) => setSim("kernel", v);
  const setGamma = (v: number) => setSim("gamma", v);
  const setDegree = (v: number) => setSim("degree", v);
  const setCoeff = (v: number) => setSim("coeff", v);
  const setEpsilon = (v: number) => setSim("epsilon", v);
  const setC = (v: number) => setSim("C", v);
  const setLr = (v: number) => setSim("lr", v);

  /* ---------- Kernel ---------- */
  const kernelFn = useCallback(
    (x1: number, x2: number) => {
      if (kernel === "linear") return x1 * x2;
      if (kernel === "poly") return Math.pow(x1 * x2 + coeff, degree);
      const d = x1 - x2;
      return Math.exp(-gamma * d * d);
    },
    [kernel, gamma, degree, coeff],
  );

  const predict = useCallback(
    (x: number) => {
      let sum = biasRef.current;
      pointsRef.current.forEach((p, i) => {
        sum += alphasRef.current[i] * kernelFn(x, p.x);
      });
      return sum;
    },
    [kernelFn],
  );

  /* ---------- Training ---------- */
  const trainStep = useCallback(() => {
    const pts = pointsRef.current;
    if (!pts.length) return true;

    for (let k = 0; k < 20; k++) {
      const i = Math.floor(Math.random() * pts.length);
      const p = pts[i];

      const err = p.y - predict(p.x);
      if (Math.abs(err) > epsilon) {
        const sign = Math.sign(err);
        let update = lr * C * sign;
        update = Math.max(-0.5, Math.min(0.5, update));

        alphasRef.current[i] += update;
        biasRef.current += update * 0.5;
      }

      alphasRef.current[i] *= 0.999;
    }

    // Converged when every point sits inside the epsilon tube. Returning
    // true lets the loop park instead of training forever.
    let maxError = 0;
    for (const p of pts) {
      maxError = Math.max(maxError, Math.abs(p.y - predict(p.x)));
    }
    return maxError <= epsilon + 1e-4;
  }, [predict, epsilon, C, lr]);

  /* ---------- Draw ---------- */
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = size;

    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const scale = width / 2.5;

    // Sample predict(x) once per frame and reuse for tube + curve.
    const step = 4;
    const count = Math.floor(width / step) + 1;
    const preds = new Float64Array(count);
    for (let idx = 0; idx < count; idx++) {
      const i = idx * step;
      preds[idx] = predict((i - cx) / scale);
    }

    // Epsilon tube
    ctx.fillStyle = "rgba(37, 99, 235, 0.12)";
    ctx.beginPath();
    for (let idx = 0; idx < count; idx++) {
      const i = idx * step;
      ctx.lineTo(i, -(preds[idx] + epsilon) * scale + cy);
    }
    for (let idx = count - 1; idx >= 0; idx--) {
      const i = idx * step;
      ctx.lineTo(i, -(preds[idx] - epsilon) * scale + cy);
    }
    ctx.closePath();
    ctx.fill();

    // Prediction curve
    ctx.strokeStyle = colors.primary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let idx = 0; idx < count; idx++) {
      const i = idx * step;
      ctx.lineTo(i, -preds[idx] * scale + cy);
    }
    ctx.stroke();

    // Points
    pointsRef.current.forEach((p) => {
      const px = p.x * scale + cx;
      const py = -p.y * scale + cy;
      const err = Math.abs(p.y - predict(p.x));

      ctx.beginPath();
      ctx.arc(px, py, err > epsilon ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = err > epsilon ? colors.destructive : colors.muted;
      ctx.fill();
    });
  }, [size, predict, epsilon, colors]);

  /* ---------- Init (ONCE) ---------- */
  useEffect(() => {
    pointsRef.current = [];
    for (let x = -0.8; x <= 0.8; x += 0.15) {
      pointsRef.current.push({ x, y: Math.sin(x * 3.5) * 0.6 });
    }
    alphasRef.current = new Array(pointsRef.current.length).fill(0);
    biasRef.current = 0;
  }, []);

  /* ---------- Animation loop (visible + not converged only) ---------- */
  const rafRef = useRef(0);
  const visibleRef = useRef(true);
  const loopRef = useRef<() => void>(() => {});

  const ensureRunning = useCallback(() => {
    if (document.hidden || !visibleRef.current || rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => loopRef.current());
  }, []);

  useEffect(() => {
    const loop = () => {
      rafRef.current = 0;
      if (!visibleRef.current || document.hidden) return;
      draw();
      if (trainStep()) return;
      rafRef.current = requestAnimationFrame(loop);
    };
    loopRef.current = loop;

    const stop = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };

    const root = containerRef.current;
    const observer = root
      ? new IntersectionObserver(
          ([entry]) => {
            visibleRef.current = entry.isIntersecting;
            if (entry.isIntersecting) {
              ensureRunning();
            } else {
              stop();
            }
          },
          { threshold: 0.01 },
        )
      : null;
    observer?.observe(root!);

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        visibleRef.current = true;
        ensureRunning();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    ensureRunning();
    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [draw, trainStep, containerRef, ensureRunning]);

  /* ---------- Interaction: drag to move, right-click to delete ---------- */
  const dragIdxRef = useRef<number | null>(null);

  /** Client coords -> canvas pixels (canvas is w-full, may be CSS-stretched). */
  const toCanvasPx = (e: { clientX: number; clientY: number; currentTarget: HTMLCanvasElement }) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      px: (e.clientX - rect.left) * (size.width / rect.width),
      py: (e.clientY - rect.top) * (size.height / rect.height),
      cssScale: size.width / rect.width,
    };
  };

  const dataFromPx = (px: number, py: number) => {
    const scale = size.width / 2.5;
    return { x: (px - size.width / 2) / scale, y: -(py - size.height / 2) / scale };
  };

  /** Index of point within grab radius, else null. */
  const nearPoint = (px: number, py: number, cssScale: number) => {
    const scale = size.width / 2.5;
    const radius = 14 * cssScale;
    for (let i = pointsRef.current.length - 1; i >= 0; i--) {
      const p = pointsRef.current[i];
      const qx = p.x * scale + size.width / 2;
      const qy = -p.y * scale + size.height / 2;
      if (Math.hypot(qx - px, qy - py) <= radius) return i;
    }
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (e.button === 2) return; // right-click handled by onContextMenu
    const { px, py, cssScale } = toCanvasPx(e);
    const idx = nearPoint(px, py, cssScale);
    if (idx !== null) {
      dragIdxRef.current = idx; // hold and move existing point
    } else {
      const { x, y } = dataFromPx(px, py);
      pointsRef.current.push({ x, y });
      alphasRef.current.push(0);
    }
    ensureRunning();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const drag = dragIdxRef.current;
    if (drag === null) return;
    const { px, py } = toCanvasPx(e);
    pointsRef.current[drag] = dataFromPx(px, py);
    ensureRunning();
  };

  const endDrag = () => {
    dragIdxRef.current = null;
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault(); // suppress browser menu
    const { px, py, cssScale } = toCanvasPx(e);
    const idx = nearPoint(px, py, cssScale);
    if (idx !== null) {
      pointsRef.current.splice(idx, 1);
      alphasRef.current.splice(idx, 1);
      ensureRunning();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const t = e.touches[0];
    const { px, py, cssScale } = toCanvasPx({
      clientX: t.clientX,
      clientY: t.clientY,
      currentTarget: e.currentTarget,
    });
    const idx = nearPoint(px, py, cssScale);
    if (idx !== null) dragIdxRef.current = idx;
    ensureRunning();
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const drag = dragIdxRef.current;
    if (drag === null) return;
    const t = e.touches[0];
    const { px, py } = toCanvasPx({
      clientX: t.clientX,
      clientY: t.clientY,
      currentTarget: e.currentTarget,
    });
    pointsRef.current[drag] = dataFromPx(px, py);
    ensureRunning();
  };

  /* ---------- UI ---------- */
  return (
    <div className="flex flex-col gap-6 mb-8 w-full max-w-5xl mx-auto">
      <SimHeader
        title="SVR: Visualizing the Regression Kernel"
        subtitle="Understanding epsilon-insensitive regression with kernels."
        isDirty={isDirty}
        onReset={() => {
          resetSim();
          alphasRef.current = new Array(pointsRef.current.length).fill(0);
          biasRef.current = 0;
          ensureRunning();
        }}
        onExport={() =>
          exportCanvasSnapshot({
            canvas: canvasRef.current,
            title: "Support Vector Regression",
            filename: "svr",
            colors,
            params: [
              { label: "kernel", value: kernel },
              ...(kernel === "rbf" ? [{ label: "γ", value: gamma }] : []),
              ...(kernel === "poly"
                ? [
                    { label: "degree", value: degree },
                    { label: "coeff", value: coeff },
                  ]
                : []),
              { label: "ε", value: epsilon },
              { label: "C", value: C },
            ],
          })
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="flex min-w-0 flex-1 items-center justify-center p-4">
          <div ref={containerRef} className="w-full">
            <canvas
              ref={canvasRef}
              width={size.width}
              height={size.height}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={endDrag}
              onMouseLeave={endDrag}
              onContextMenu={handleContextMenu}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={endDrag}
              className="w-full rounded-lg border bg-background cursor-crosshair touch-none"
            />
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Click to add · drag a point to move it · right-click a point to delete it
            </p>
          </div>
        </Card>

        <Card className="p-4 space-y-5">
          <div className="space-y-2">
            <Select
              value={kernel}
              onValueChange={(v) => setKernel(v as KernelType)}
              items={[
                { value: "rbf", label: "RBF" },
                { value: "poly", label: "Polynomial" },
                { value: "linear", label: "Linear" },
              ]}
            >
              <SelectLabel className="text-sm font-medium">Kernel</SelectLabel>
              <SelectTrigger className="flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-border bg-muted/60 px-3 py-2 text-sm whitespace-nowrap shadow-xs outline-none transition-colors hover:bg-muted/80 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-open:bg-muted/80 dark:bg-background dark:hover:bg-muted/40 dark:data-open:bg-muted/40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="z-100 min-w-40 rounded-lg border border-border bg-muted p-1 text-foreground shadow-xl ring-1 ring-black/5 dark:bg-background dark:ring-white/10">
                <SelectItem value="rbf" className="cursor-pointer rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-primary/10 data-[highlighted]:text-primary">RBF</SelectItem>
                <SelectItem value="poly" className="cursor-pointer rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-primary/10 data-[highlighted]:text-primary">Polynomial</SelectItem>
                <SelectItem value="linear" className="cursor-pointer rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-primary/10 data-[highlighted]:text-primary">Linear</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {kernel === "rbf" && (
            <SliderBlock
              label="Gamma"
              value={gamma}
              setValue={setGamma}
              min={0.1}
              max={10}
              step={0.1}
            />
          )}

          {kernel === "poly" && (
            <>
              <SliderBlock
                label="Degree"
                value={degree}
                setValue={setDegree}
                min={2}
                max={5}
                step={1}
              />
              <SliderBlock
                label="Coeff"
                value={coeff}
                setValue={setCoeff}
                min={0}
                max={5}
                step={0.5}
              />
            </>
          )}

          <SliderBlock
            label="Epsilon"
            value={epsilon}
            setValue={setEpsilon}
            min={0.01}
            max={0.5}
            step={0.01}
          />
          <SliderBlock
            label="C"
            value={C}
            setValue={setC}
            min={1}
            max={100}
            step={1}
          />
          <SliderBlock
            label="Learning Rate"
            value={lr}
            setValue={setLr}
            min={0.001}
            max={0.1}
            step={0.001}
          />

          <Button
            variant="destructive"
            onClick={() => {
              pointsRef.current = [];
              alphasRef.current = [];
              biasRef.current = 0;
              draw();
              ensureRunning();
            }}
            className="cursor-pointer"
          >
            Clear Points
          </Button>
        </Card>
      </div>
    </div>
  );
}

/* ---------- Slider helper ---------- */
function SliderBlock({
  label,
  value,
  setValue,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  setValue: (v: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <Label>{label}</Label>
        <span className="font-mono text-muted-foreground">{value}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => setValue(v[0])}
      />
    </div>
  );
}