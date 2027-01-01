import * as React from "react";
import { buttonClass, Button } from "../components/button";
import { DescriptionList } from "../components/content";
import { Field, InputWithUnit } from "../components/field";
import { PageHeader } from "../components/navigation";
import { SidePanel } from "../components/side-panel";
import { BerthPlan, PlanLegend } from "./berth-plan";
import { berths, fits, type Berth } from "./data";
import { navigate, useRoute } from "./router";
import { MarinaShell, Page } from "./shell";

/** Accepts "9.5", "9,5" and "9.5 m". Returns null for anything else, including 0. */
export function parseMetres(text: string) {
  const match = /^\s*(\d+(?:[.,]\d+)?)\s*m?\s*$/i.exec(text);
  return (match && Number(match[1]!.replace(",", "."))) || null;
}

export function BerthsScreen() {
  const { params } = useRoute();
  const [length, setLength] = React.useState(params.get("length") ?? "");
  const [draught, setDraught] = React.useState(params.get("draught") ?? "");
  const metres = parseMetres(length);
  const depth = parseMetres(draught) ?? 0;
  const badDraught = Boolean(draught.trim()) && !depth;
  const matches = metres === null || badDraught ? undefined : (berth: Berth) => fits(berth, metres, depth);
  const count = matches ? berths.filter(matches).length : 0;
  const selected = berths.find((berth) => berth.id === params.get("berth"));
  // Keep the last berth while the panel closes, so its content doesn't vanish mid-animation.
  const lastBerth = React.useRef(selected);
  if (selected) lastBerth.current = selected;
  const shown = selected ?? lastBerth.current;
  const go = (berth?: string) => navigate("/examples/berths", { length, draught, berth });

  return (
    <MarinaShell>
      <Page>
        <PageHeader title="Berths" description={`${berths.filter((berth) => berth.state === "free").length} of ${berths.length} are free tonight.`} actions={<a href="#/examples/booking" className={buttonClass()}>New booking</a>} />
        <section aria-label="Find a berth" className="flex flex-wrap items-end gap-4">
          <Field label="Boat length" className="w-32"><InputWithUnit after="m" inputMode="decimal" placeholder="9.5" value={length} onChange={(event) => setLength(event.target.value)} /></Field>
          <Field label="Draught" className="w-32"><InputWithUnit after="m" inputMode="decimal" placeholder="1.6" value={draught} onChange={(event) => setDraught(event.target.value)} /></Field>
          <p aria-live="polite" className="py-2 text-muted">
            {matches ? (count ? <><strong className="font-semibold text-fg">{count} {count === 1 ? "berth fits" : "berths fit"}</strong>{depth ? ", with 0.3 m under the keel" : " by length. Add the draught to check the depth."}</> : metres !== null && metres > 15 ? "No free berth fits. The longest takes 15 m." : "No free berth is long and deep enough.") : metres !== null ? "Enter the draught in metres, such as 1.6" : length ? "Enter the length in metres, such as 9.5" : "Enter a length to see where a boat fits."}
          </p>
          {(length || draught) && <Button variant="ghost" onClick={() => { setLength(""); setDraught(""); }}>Clear</Button>}
        </section>
        <div className="grid gap-6">
          <PlanLegend />
          <BerthPlan berths={berths} matches={matches} selected={selected?.id} onSelect={(berth) => go(berth.id)} />
        </div>
      </Page>
      <SidePanel
        open={Boolean(selected)}
        onOpenChange={(open) => !open && go()}
        title={shown ? `Berth ${shown.id}` : ""}
        description={shown && { free: "Free tonight", occupied: `Occupied until ${shown.until === "Season" ? "the end of the season" : shown.until}`, arriving: `Arriving today, until ${shown.until}`, closed: "Closed while the cleat is replaced" }[shown.state]}
        footer={shown?.state === "free" && <a href={`#/examples/booking?berth=${shown.id}`} className={buttonClass()}>Book {shown.id}</a>}
      >
        {shown && (
          <div className="grid gap-8">
            {shown.boat && <section className="grid gap-3"><h3 className="font-semibold">{shown.boat.name}</h3><DescriptionList items={[{ label: "Owner", value: shown.boat.owner }, { label: "Length", value: `${shown.boat.length} m` }, { label: "Draught", value: `${shown.boat.draught} m` }]} /></section>}
            <section className="grid gap-3"><h3 className="font-semibold">Berth</h3><DescriptionList items={[{ label: "Takes up to", value: `${shown.maxLength} m` }, { label: "Depth", value: `${shown.depth} m at low water` }, { label: "Pontoon", value: `${shown.pontoon}, ${shown.side} side` }]} /></section>
          </div>
        )}
      </SidePanel>
    </MarinaShell>
  );
}
