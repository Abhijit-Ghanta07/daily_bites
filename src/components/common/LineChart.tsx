"use client";

import { useState } from "react";

export type LineChartPoint = {
  label: string;
  value: number;
};

export type LineChartColor = "chart-1" | "chart-2" | "chart-3" | "chart-4" | "chart-5";

// Tailwind's scanner only finds class names that appear as complete literal
// strings in source — `stroke-${color}` would silently generate no CSS, so
// every combination is spelled out here instead of built dynamically.
const COLOR_CLASSES: Record<LineChartColor, { stroke: string; fill: string }> = {
  "chart-1": { stroke: "stroke-chart-1", fill: "fill-chart-1" },
  "chart-2": { stroke: "stroke-chart-2", fill: "fill-chart-2" },
  "chart-3": { stroke: "stroke-chart-3", fill: "fill-chart-3" },
  "chart-4": { stroke: "stroke-chart-4", fill: "fill-chart-4" },
  "chart-5": { stroke: "stroke-chart-5", fill: "fill-chart-5" },
};

type LineChartProps = {
  data: LineChartPoint[];
  color?: LineChartColor;
  valueFormatter?: (value: number) => string;
};

const WIDTH = 320;
const HEIGHT = 140;
const PAD_TOP = 16;
const PAD_BOTTOM = 24;
const PAD_X = 8;

// A single-series line chart — no legend needed (the card title names the
// series). Ships gridlines, an end-value direct label, and a hover
// crosshair + tooltip so every value is reachable without guessing.
export function LineChart({ data, color = "chart-1", valueFormatter = (value) => String(value) }: LineChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const colorClasses = COLOR_CLASSES[color];

  if (data.length === 0) {
    return (
      <p className="body-sm py-8 text-center text-on-surface-variant">Not enough data yet.</p>
    );
  }

  const values = data.map((point) => point.value);
  const maxValue = Math.max(...values, 0);
  const minValue = Math.min(...values, 0);
  const range = maxValue - minValue || 1;

  const plotWidth = WIDTH - PAD_X * 2;
  const step = data.length > 1 ? plotWidth / (data.length - 1) : 0;

  const toX = (index: number) => PAD_X + index * step;
  const toY = (value: number) =>
    HEIGHT - PAD_BOTTOM - ((value - minValue) / range) * (HEIGHT - PAD_TOP - PAD_BOTTOM);

  const points = data.map((point, index) => ({ x: toX(index), y: toY(point.value), ...point }));
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");

  const gridLines = [0, 0.5, 1].map((fraction) => HEIGHT - PAD_BOTTOM - fraction * (HEIGHT - PAD_TOP - PAD_BOTTOM));

  const hovered = hoverIndex !== null ? points[hoverIndex] : null;
  const last = points[points.length - 1];

  // Show every label when there are few points; otherwise just the ends —
  // labelling every month on a 12-point trend would collide and go unread.
  const showAllLabels = data.length <= 4;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-36 w-full"
        role="img"
        aria-label="Trend chart"
        onPointerLeave={() => setHoverIndex(null)}
      >
        {gridLines.map((y) => (
          <line key={y} x1={PAD_X} x2={WIDTH - PAD_X} y1={y} y2={y} className="stroke-border" strokeWidth={1} />
        ))}

        <path
          d={path}
          fill="none"
          className={colorClasses.stroke}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* End-point marker with a surface ring, plus its direct value label. */}
        <circle cx={last.x} cy={last.y} r={4} className={colorClasses.fill} stroke="var(--card)" strokeWidth={2} />
        <text
          x={Math.min(last.x, WIDTH - 34)}
          y={Math.max(last.y - 8, 10)}
          className="label-sm fill-on-surface"
          fontSize={10}
        >
          {valueFormatter(last.value)}
        </text>

        {hovered && (
          <>
            <line
              x1={hovered.x}
              x2={hovered.x}
              y1={PAD_TOP}
              y2={HEIGHT - PAD_BOTTOM}
              className="stroke-muted-foreground"
              strokeWidth={1}
            />
            <circle cx={hovered.x} cy={hovered.y} r={4} className={colorClasses.fill} stroke="var(--card)" strokeWidth={2} />
          </>
        )}

        {/* Invisible full-height hit columns — the hover target, not the mark. */}
        {points.map((point, index) => (
          <rect
            key={point.label}
            x={PAD_X + index * step - step / 2}
            y={0}
            width={step || plotWidth}
            height={HEIGHT}
            fill="transparent"
            onPointerMove={() => setHoverIndex(index)}
            onFocus={() => setHoverIndex(index)}
            tabIndex={0}
            aria-label={`${point.label}: ${valueFormatter(point.value)}`}
          />
        ))}
      </svg>

      {hovered && (
        <div
          className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-md border border-border bg-popover px-2 py-1 shadow-md"
          style={{ left: `${(hovered.x / WIDTH) * 100}%` }}
        >
          <p className="label-md whitespace-nowrap text-on-surface">{valueFormatter(hovered.value)}</p>
          <p className="label-sm whitespace-nowrap text-on-surface-variant">{hovered.label}</p>
        </div>
      )}

      <div className="flex justify-between px-1">
        {showAllLabels
          ? data.map((point) => (
              <span key={point.label} className="label-sm text-on-surface-variant">
                {point.label}
              </span>
            ))
          : (
              <>
                <span className="label-sm text-on-surface-variant">{data[0].label}</span>
                <span className="label-sm text-on-surface-variant">{data[data.length - 1].label}</span>
              </>
            )}
      </div>
    </div>
  );
}
