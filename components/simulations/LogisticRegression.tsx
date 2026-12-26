"use client";

import { useEffect } from "react";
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
import { useSimColors } from "@/lib/sim-theme";
import { exportCanvasSnapshot } from "@/lib/sim-export";
import { numberParam, useSimState } from "@/lib/hooks/use-sim-state";

const SIM_SCHEMA = {
  hours: numberParam(5.0, { min: 0, max: 10, decimals: 1 }),
};

export default function LogisticRegression() {
  const {
    state: sim,
    set: setSim,
    reset: resetSim,
    isDirty,
  } = useSimState(SIM_SCHEMA);
  const { hours } = sim;
  const setHours = (v: number) => setSim("hours", v);
  const { containerRef, canvasRef, size } = useResponsiveCanvas({
    maxWidth: 500,
    aspectRatio: 10 / 3,
    minHeight: 120,
  });

  // Model Coefficients (trained)
  const b0 = -4;
  const b1 = 0.8;

  const simColors = useSimColors();
  const colors = {
    ...simColors,
    gridLine: simColors.grid,
    curve: simColors.primary,
    dotOutline: simColors.background,
  };

  // Math
  const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

  // Computed values
  const z = b0 + b1 * hours;
  const probability = sigmoid(z);
  const probPercent = (probability * 100).toFixed(1);
  const isPass = probability >= 0.5;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = size.width;
    const height = size.height;

    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);

    // Draw Grid (50% line)
    ctx.strokeStyle = colors.gridLine;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    // Draw S-Curve
    ctx.beginPath();
    ctx.lineWidth = 3; 
    ctx.strokeStyle = colors.curve;
    for (let x = 0; x <= 10; x += 0.1) {
      const zVal = b0 + b1 * x;
      const yVal = sigmoid(zVal);

      const px = (x / 10) * width;
      const py = height - yVal * height;

      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke(); 

    // Draw Current User Dot (fixed colors)
    const dotX = (hours / 10) * width;
    const dotY = height - probability * height;

    ctx.beginPath();
    ctx.arc(dotX, dotY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = isPass ? colors.success : colors.destructive;
    ctx.fill();
    ctx.strokeStyle = colors.dotOutline;
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [hours, probability, isPass, b0, size, simColors]);

  return (
    <div className="flex flex-col gap-6 mb-8 items-center w-full max-w-5xl mx-auto">
      <SimHeader
        title="Logistic Regression"
        subtitle="An interactive visualization of binary classification and decision boundaries"
        isDirty={isDirty}
        onReset={resetSim}
        onExport={() =>
          exportCanvasSnapshot({
            canvas: canvasRef.current,
            title: "Logistic Regression",
            filename: "logistic-regression",
            colors: simColors,
            params: [
              { label: "hours", value: hours.toFixed(1) },
              { label: "P(pass)", value: `${probPercent}%` },
              { label: "class", value: isPass ? "Pass" : "Fail" },
            ],
          })
        }
      />

      <Card className="max-w-5xl w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Will You Pass?</CardTitle>
          <CardDescription>
            Move the slider to see how <strong>Logistic Regression</strong>{" "}
            calculates probability.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-sm font-medium">Hours Studied</label>
              <span className="text-2xl font-bold text-primary">
                {hours.toFixed(1)}
              </span>
            </div>
            <Slider
              min={0}
              max={10}
              step={0.1}
              value={[hours]}
              onValueChange={([val]) => setHours(val)}
            />
          </div>

          {/* Visual Result */}
          <div
            className={`text-center py-6 text-2xl font-bold rounded-lg transition-colors text-white shadow-md ${
              isPass
                ? "bg-green-500 shadow-green-500/20"
                : "bg-red-500 shadow-red-500/20"
            }`}
          >
            {isPass ? "PASS" : "FAIL"}
          </div>

          {/* Explanation */}
          <div className="bg-muted/50 p-4 rounded-lg text-sm space-y-4">
            <div>
              <div className="font-semibold mb-1">
                1. The Prediction (Sigmoid)
              </div>
              <div className="flex justify-between mb-1">
                <span>Probability:</span>
                <span className="font-mono font-bold">{probPercent}%</span>
              </div>
              {/* Bar Component */}
              <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-foreground/20 z-10" />
                <div
                  className={`h-full transition-all duration-300 ${isPass ? "bg-green-500" : "bg-red-500"}`}
                  style={{ width: `${probPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0% (Fail)</span>
                <span>Threshold (50%)</span>
                <span>100% (Pass)</span>
              </div>
            </div>

            <div className="pt-2 border-t">
              <div className="font-semibold mb-1">2. The Decision</div>
              <p className="text-muted-foreground">
                {isPass
                  ? "Probability ≥ 50%. Model predicts Class 1 (Pass)."
                  : "Probability < 50%. Model predicts Class 0 (Fail)."}
              </p>
            </div>
          </div>

          {/* Canvas Graph */}
          <div ref={containerRef} className="border rounded-lg p-4 bg-background">
            <canvas
              ref={canvasRef}
              width={size.width}
              height={size.height}
              className="w-full"
            />
          </div>
          <p className="text-xs text-center text-muted-foreground">
            The blue curve represents the logistic regression model.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
