import { cn } from "../components/cn";
import type { Berth } from "./data";

const describe = (berth: Berth) =>
  `${berth.id}, ${{ free: "free", occupied: `occupied by ${berth.boat?.name}`, arriving: `${berth.boat?.name} arrives today`, closed: "closed for repair" }[berth.state]}, up to ${berth.maxLength} metres`;

/** The marina from above. Hulls are drawn to scale, so spare room is visible at a glance. */
export function BerthPlan({ berths, matches, selected, onSelect, className }: { berths: Berth[]; matches?: (berth: Berth) => boolean; selected?: string; onSelect?: (berth: Berth) => void; className?: string }) {
  return (
    <div className={cn("grid gap-6", className)}>
      {(["A", "B", "C"] as const).map((pontoon) => {
        const row = (side: Berth["side"]) => berths.filter((berth) => berth.pontoon === pontoon && berth.side === side);
        const height = { A: 64, B: 88, C: 108 }[pontoon];
        const slip = (berth: Berth) => {
          const match = matches?.(berth);
          const dim = matches && !match;
          const content = (
            <>
              {berth.boat && <Hull length={(berth.boat.length / berth.maxLength) * (height - 10)} dashed={berth.state === "arriving"} flip={berth.side === "south"} dim={dim} />}
              {berth.state === "closed" && <span aria-hidden="true" className="forced-color-adjust-none absolute inset-2 rounded-sm bg-[repeating-linear-gradient(135deg,var(--border-strong)_0_1px,transparent_1px_6px)]" />}
              {(berth.state === "free" || match) && <span aria-hidden="true" className={cn("relative text-xs tabular-nums", match ? "font-semibold text-accent" : dim ? "text-subtle" : "text-fg")}>{berth.id}</span>}
            </>
          );
          const style = cn(
            "relative flex w-full min-w-0 justify-center border-x border-line-strong",
            berth.side === "north" ? "items-end pb-1.5" : "items-start pt-1.5",
            match && "bg-accent-soft forced-colors:outline-1 forced-colors:-outline-offset-3",
            selected === berth.id && "z-10 bg-accent-soft outline-2 outline-accent",
          );
          return (
            <li key={berth.id} className="min-w-0 not-first:-ml-px">
              {onSelect ? (
                <button type="button" aria-label={describe(berth)} aria-pressed={selected === berth.id} onClick={() => onSelect(berth)} style={{ height }} className={cn(style, "transition-colors hover:tint")}>{content}</button>
              ) : (
                <div style={{ height }} className={style}><span className="sr-only">{describe(berth)}</span>{content}</div>
              )}
            </li>
          );
        };
        const north = row("north");
        const columns = { gridTemplateColumns: `repeat(${north.length}, minmax(0, 1fr))` };
        return (
          <section key={pontoon} aria-label={`Pontoon ${pontoon}`}>
            <ul className="grid" style={columns}>{north.map(slip)}</ul>
            <div className="flex h-6 items-center forced-colors:bg-surface forced-colors:outline-1 forced-colors:-outline-offset-1 forced-colors:outline-line justify-between bg-line px-2 text-xs"><span className="font-semibold">{pontoon}</span><span className="text-muted">to {north[0]!.maxLength} m</span></div>
            <ul className="grid" style={columns}>{row("south").map(slip)}</ul>
          </section>
        );
      })}
    </div>
  );
}

function Hull({ length, dashed, flip, dim }: { length: number; dashed?: boolean; flip: boolean; dim?: boolean }) {
  const width = Math.max(14, length * 0.34);
  return (
    <svg aria-hidden="true" width={width} height={length} viewBox="0 0 34 100" preserveAspectRatio="none" className={cn("absolute", flip ? "top-1 rotate-180" : "bottom-1", dim && "opacity-70")}>
      <path d="M17 1 C27 16 33 34 33 56 C33 76 31 90 29 99 L5 99 C3 90 1 76 1 56 C1 34 7 16 17 1Z" vectorEffect="non-scaling-stroke" strokeDasharray={dashed ? "3 3" : undefined} className={cn("stroke-line-control", dashed ? "fill-none" : "fill-surface")} />
      {!dashed && <path d="M17 26 C22 34 25 44 25 56 L25 84 L9 84 L9 56 C9 44 12 34 17 26Z" className="fill-line" />}
    </svg>
  );
}

export function PlanLegend() {
  const item = "flex items-center gap-2";
  return (
    <ul aria-label="Key" className="flex flex-wrap gap-x-5 gap-y-2 text-muted">
      <li className={item}><span className="h-4 w-2.5 rounded-t-full border border-line-control bg-surface" />Occupied</li>
      <li className={item}><span className="h-4 w-2.5 rounded-t-full border border-dashed border-line-control" />Arriving today</li>
      <li className={item}><span className="text-xs text-fg">A3</span>Free</li>
      <li className={item}><span className="forced-color-adjust-none h-4 w-2.5 bg-[repeating-linear-gradient(135deg,var(--border-strong)_0_1px,transparent_1px_4px)]" />Closed</li>
    </ul>
  );
}
