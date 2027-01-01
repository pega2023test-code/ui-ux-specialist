/**
 * LineChart: change over time, one measure. BarList: compare named amounts.
 * - Title the finding above the chart: "Fuel sales fell in October".
 * - One axis, one hue. For two measures use two charts.
 * - Pointer or arrow keys read exact values. "Show as table" gives the same data as text.
 */
import * as React from "react";
import { cn } from "./cn";

export type Point = { x: number; y: number };
export type Marker = { x: number; label: string; tone?: "default" | "danger" };

const charWidth = 6.6; // average at 12px, for placing labels

export type LineChartProps = {
  label: string; points: Point[]; xTicks: number[]; yTicks: number[]; formatX: (x: number) => string; formatY: (y: number) => string;
  threshold?: { y: number; label: string }; markers?: Marker[]; now?: { x: number; label: string }; height?: number; className?: string;
};

export function LineChart(props: LineChartProps) {
  if (props.points.length < 2) return <p className={cn("text-muted", props.className)}>Not enough data for a chart yet.</p>;
  return <Plot {...props} />;
}

function Plot({ label, points, xTicks, yTicks, formatX, formatY, threshold, markers = [], now, height = 240, className }: LineChartProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(640);
  const [active, setActive] = React.useState<number | null>(null);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => entry && setWidth(entry.contentRect.width));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const margin = { top: 28, right: 12, bottom: 26, left: 14 + Math.max(...yTicks.map((y) => formatY(y).length)) * charWidth };
  const [x0, x1] = [points[0]!.x, points.at(-1)!.x];
  const [y0, y1] = [Math.min(...yTicks), Math.max(...yTicks)];
  const sx = (x: number) => margin.left + ((x - x0) / (x1 - x0)) * (width - margin.left - margin.right);
  const sy = (y: number) => height - margin.bottom - ((y - y0) / (y1 - y0)) * (height - margin.top - margin.bottom);
  const nearest = (x: number) => points.reduce((best, point, index) => (Math.abs(point.x - x) < Math.abs(points[best]!.x - x) ? index : best), 0);
  const point = active === null ? null : points[active]!;
  const ticks = width < 480 ? xTicks.filter((_, index) => index % 2 === 0) : xTicks;

  // Put the threshold label beside its line, in the first spot clear of the curve, gridlines and "now" line.
  const labelAt = () => {
    if (!threshold) return null;
    const wide = threshold.label.length * charWidth;
    const line = sy(threshold.y);
    const right = width - margin.right;
    for (const below of [false, true]) {
      for (let end = right; end - wide > margin.left; end -= 12) {
        const [top, bottom] = below ? [line + 2, line + 20] : [line - 20, line - 2];
        const inside = (x: number) => sx(x) > end - wide - 6 && sx(x) < end + 6;
        if (!points.some((p) => inside(p.x) && sy(p.y) > top - 4 && sy(p.y) < bottom + 4) && !(now && inside(now.x)) && !yTicks.some((y) => sy(y) > top && sy(y) < bottom)) return { x: end, y: below ? line + 15 : line - 6 };
      }
    }
    return { x: right, y: line - 6 };
  };
  const thresholdLabel = labelAt();
  const rows = points.length <= 24 ? points : xTicks.map((x) => points[nearest(x)]!);

  return (
    <div className={className}>
    <div ref={ref} className="relative">
      <svg
        width={width}
        height={height}
        role="slider"
        tabIndex={0}
        aria-label={`${label}. Use the arrow keys to read values.`}
        aria-valuemin={x0}
        aria-valuemax={x1}
        aria-valuenow={point?.x ?? x0}
        aria-valuetext={point ? `${formatX(point.x)}: ${formatY(point.y)}` : "No point selected"}
        className="block max-w-full touch-pan-y rounded-sm"
        onPointerMove={(event) => setActive(nearest(x0 + ((event.clientX - event.currentTarget.getBoundingClientRect().left - margin.left) / (width - margin.left - margin.right)) * (x1 - x0)))}
        onPointerLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
        onKeyDown={(event) => {
          const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
          if (step) { event.preventDefault(); setActive((index) => Math.min(points.length - 1, Math.max(0, (index ?? (step > 0 ? -1 : points.length)) + step))); }
          if (event.key === "Home") { event.preventDefault(); setActive(0); }
          if (event.key === "End") { event.preventDefault(); setActive(points.length - 1); }
        }}
      >
        <g className="fill-muted text-xs tabular-nums">
          {yTicks.map((y) => (
            <g key={y}>
              <line x1={margin.left} x2={width - margin.right} y1={sy(y)} y2={sy(y)} className="stroke-line forced-colors:opacity-40" />
              <text x={margin.left - 8} y={sy(y)} dy="0.32em" textAnchor="end">{formatY(y)}</text>
            </g>
          ))}
          {ticks.map((x) => <text key={x} x={sx(x)} y={height - 6} textAnchor={x === x0 ? "start" : x === x1 ? "end" : "middle"}>{formatX(x)}</text>)}
        </g>
        {threshold && (
          <g>
            <line x1={margin.left} x2={width - margin.right} y1={sy(threshold.y)} y2={sy(threshold.y)} strokeDasharray="4 4" className="stroke-danger" />
            <text x={thresholdLabel!.x} y={thresholdLabel!.y} textAnchor="end" className="fill-fg text-xs">{threshold.label}</text>
          </g>
        )}
        {now && (
          <g>
            <line x1={sx(now.x)} x2={sx(now.x)} y1={margin.top - 10} y2={height - margin.bottom} className="stroke-line-control" />
            <text x={sx(now.x)} y={12} textAnchor="middle" className="fill-fg text-xs font-medium">{now.label}</text>
          </g>
        )}
        <path d={points.map((p, index) => `${index ? "L" : "M"}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join("")} fill="none" strokeWidth={2} strokeLinejoin="round" className="stroke-accent" />
        {markers.map((marker) => (
          <circle key={`${marker.x}-${marker.label}`} cx={sx(marker.x)} cy={sy(points[nearest(marker.x)]!.y)} r={4.5} strokeWidth={2} className={cn("stroke-canvas", marker.tone === "danger" ? "fill-danger" : "fill-fg")} />
        ))}
        {point && (
          <g>
            <line x1={sx(point.x)} x2={sx(point.x)} y1={margin.top} y2={height - margin.bottom} className="stroke-muted" />
            <circle cx={sx(point.x)} cy={sy(point.y)} r={5} strokeWidth={2} className="fill-accent stroke-canvas" />
          </g>
        )}
      </svg>
      {point && (
        <div aria-hidden="true" className="forced-color-adjust-none pointer-events-none absolute top-7 rounded-sm bg-action px-2 py-1 text-xs whitespace-nowrap text-on-action tabular-nums" style={sx(point.x) > width / 2 ? { right: width - sx(point.x) + 10 } : { left: sx(point.x) + 10 }}>
          {formatX(point.x)} <strong className="ml-1 font-semibold">{formatY(point.y)}</strong>
          {markers.filter((marker) => nearest(marker.x) === active).map((marker) => <span key={marker.label} className="block">{marker.label}</span>)}
        </div>
      )}
    </div>
    <details className="mt-2">
      <summary className="w-fit cursor-pointer rounded-sm py-1 text-xs text-muted hover:text-fg pointer-coarse:py-3.5">Show as table</summary>
      <table className="mt-2 text-xs tabular-nums">
        <caption className="sr-only">{label}</caption>
        <tbody>
          {rows.map((p) => <tr key={p.x} className="border-t border-line"><th scope="row" className="py-1.5 pr-8 text-left font-normal text-muted">{formatX(p.x)}</th><td className="py-1.5 text-right">{formatY(p.y)}</td></tr>)}
          {markers.map((marker) => <tr key={`${marker.x}-${marker.label}`} className="border-t border-line"><th scope="row" className="py-1.5 pr-8 text-left font-normal text-muted">{formatX(marker.x)}, {marker.label}</th><td className="py-1.5 text-right">{formatY(points[nearest(marker.x)]!.y)}</td></tr>)}
        </tbody>
      </table>
    </details>
    </div>
  );
}

export function BarList({ label, items, format }: { label: string; items: { label: string; value: number }[]; format: (value: number) => string }) {
  const max = Math.max(...items.map((item) => item.value), 1);
  return (
    <ul aria-label={label} className="grid gap-3">
      {items.map((item) => (
        <li key={item.label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5">
          <span>{item.label}</span>
          <span className="tabular-nums">{format(item.value)}</span>
          <span aria-hidden="true" className="col-span-full h-2"><span className="forced-color-adjust-none block h-full rounded-r-sm bg-accent" style={{ width: `${(item.value / max) * 100}%` }} /></span>
        </li>
      ))}
    </ul>
  );
}
