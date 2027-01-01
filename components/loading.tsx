/**
 * Loading: pick by expected wait (patterns/states.md).
 * - Under 400ms: nothing. Wrap indicators in `useDelayed` so they never flash.
 * - Known layout: Skeleton in the shape of the real content.
 * - Measurable work: ProgressBar. Never fake the value.
 */
import * as React from "react";
import { Progress } from "@base-ui/react/progress";
import { cn } from "./cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn("size-4 animate-spin motion-reduce:animate-pulse", className)}>
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.75" opacity="0.25" />
      <path d="M14.25 8A6.25 6.25 0 0 0 8 1.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("forced-color-adjust-none block h-3.5 rounded-sm bg-line forced-colors:bg-surface forced-colors:outline-1 forced-colors:-outline-offset-1 forced-colors:outline-line motion-safe:animate-pulse", className)} />;
}

/** True once `active` has lasted `delay` ms, then stays true for at least `min` ms. */
export function useDelayed(active: boolean, delay = 400, min = 300) {
  const [shown, setShown] = React.useState(false);
  const since = React.useRef(0);
  React.useEffect(() => {
    if (active === shown) return;
    const wait = active ? delay : Math.max(0, min - (Date.now() - since.current));
    const timer = setTimeout(() => {
      if (active) since.current = Date.now();
      setShown(active);
    }, wait);
    return () => clearTimeout(timer);
  }, [active, shown, delay, min]);
  return shown;
}

export function ProgressBar({ label, value, max = 100, format, className }: { label: string; value: number; max?: number; format?: (value: number, max: number) => string; className?: string }) {
  const text = format ? format(value, max) : `${Math.round((value / max) * 100)}%`;
  return (
    <Progress.Root value={value} max={max} getAriaValueText={() => text} className={cn("grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm", className)}>
      <Progress.Label className="font-medium">{label}</Progress.Label>
      <span aria-hidden="true" className="text-muted tabular-nums">{text}</span>
      <Progress.Track className="forced-color-adjust-none col-span-full h-1.5 overflow-hidden rounded-sm bg-line forced-colors:bg-surface forced-colors:outline-1 forced-colors:-outline-offset-1 forced-colors:outline-line">
        <Progress.Indicator className="h-full bg-action transition-[width] duration-slow" />
      </Progress.Track>
    </Progress.Root>
  );
}
