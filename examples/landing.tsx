import * as React from "react";
import { buttonClass } from "../components/button";
import { LineChart } from "../components/chart";
import { Accordion } from "../components/content";
import { Field, InputWithUnit } from "../components/field";
import { BerthPlan } from "./berth-plan";
import { parseMetres } from "./berths";
import { berths, clock, fits, formatMoney, shutWindows, tide, type Berth } from "./data";
import { Wordmark } from "./shell";

export function LandingScreen() {
  const [length, setLength] = React.useState("9.5");
  const metres = parseMetres(length);
  const matches = (berth: Berth) => metres !== null && fits(berth, metres, 0);
  const count = berths.filter(matches).length;
  const [draught, setDraught] = React.useState("2.1");
  const keel = parseMetres(draught);
  const need = (keel ?? 0) + 0.3;
  const windows = shutWindows(need);
  const entry = keel === null ? "Type a draught in metres, such as 2.1"
    : !windows.length ? "Can enter at any time today"
    : windows.some(({ from, to }) => from === 6 && to === 24) ? "Too deep for this entrance, even at high water"
    : `Can't enter ${windows.map(({ from, to }) => (from === 6 ? `before ${clock(to)}` : to === 24 ? `after ${clock(from)}` : `from ${clock(from)} to ${clock(to)}`)).join(" or ")}`;

  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-8">
        <Wordmark />
        <nav aria-label="Main" className="flex items-center gap-6">
          <a href="#price" onClick={(event) => { event.preventDefault(); document.getElementById("price")?.scrollIntoView(); }} className="py-2 hover:underline pointer-coarse:py-3">Price</a>
          <a href="#/examples/sign-in" className="py-2 hover:underline pointer-coarse:py-3">Sign in</a>
        </nav>
      </header>
      <main id="main">
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-20 sm:px-8 lg:pt-16">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <h1 className="max-w-[15ch] text-display font-semibold">Find the berth before the radio goes quiet</h1>
            <div className="grid gap-6">
              <p className="max-w-[44ch] text-lg text-muted">Quayside keeps the berth plan, the tide and the bill in one place, for marinas with 20 to 200 berths.</p>
              <a href="#/examples/today" className={buttonClass({ size: "lg", className: "w-fit" })}>Open the sample marina</a>
            </div>
          </div>
          <div className="grid gap-6 border-t border-line-strong pt-6">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
              <Field label="A boat is on the radio. How long is she?"><InputWithUnit after="m" inputMode="decimal" value={length} onChange={(event) => setLength(event.target.value)} className="w-32" /></Field>
              <p aria-live="polite" className="py-2 text-md">{metres === null ? "Type a length in metres, such as 9.5" : count ? <><strong className="font-semibold">{count} free {count === 1 ? "berth fits" : "berths fit"}.</strong> <span className="text-muted">Marked on the plan below.</span></> : "Nothing free that long tonight. The longest berth takes 15 m."}</p>
            </div>
            <BerthPlan berths={berths} matches={matches} />
          </div>
        </section>

        <section aria-labelledby="tide-heading" className="border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-8 px-4 py-20 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="grid gap-5">
              <h2 id="tide-heading" className="text-2xl font-semibold">It checks the tide against every keel</h2>
              <p className="max-w-[46ch] text-md text-muted">Give Quayside the depth over your sill. When a booking lands at low water, you hear about it that morning, with the first time she can come in.</p>
              <Field label="Try a draught" className="w-32"><InputWithUnit after="m" inputMode="decimal" value={draught} onChange={(event) => setDraught(event.target.value)} /></Field>
              <p aria-live="polite" className="font-medium">{entry}</p>
            </div>
            <LineChart label="Depth over the sill" points={tide} xTicks={[6, 9, 12, 15, 18, 21, 24]} yTicks={[0, 2, 4, 6]} formatX={clock} formatY={(value) => `${Number(value.toFixed(1))} m`} threshold={need <= 6 ? { y: need, label: `Needs ${need.toFixed(1)} m` } : undefined} height={300} />
          </div>
        </section>

        <section aria-labelledby="day-heading" className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-4 py-20 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <h2 id="day-heading" className="max-w-[16ch] text-2xl font-semibold">What it takes off the harbour desk</h2>
          <dl className="divide-y divide-line border-t border-line">
            {[["Invoices", "Written from the stay itself: metres, nights, metered power. Overdue ones line up for a reminder you approve."], ["Shore power", "Flags a meter that keeps running after the boat has gone."], ["Letters", "Drafts season letters from last year's, with this year's dates and prices. You edit and send."], ["Papers", "Asks for insurance before arrival, and tells you who hasn't replied."]].map(([term, text]) => (
              <div key={term} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[9rem_1fr]"><dt className="text-md font-semibold">{term}</dt><dd className="max-w-prose text-md text-muted">{text}</dd></div>
            ))}
          </dl>
        </section>

        <section id="price" aria-labelledby="price-heading" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-4 py-20 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="grid content-start gap-4">
              <h2 id="price-heading" className="text-2xl font-semibold">{formatMoney(1.9)} per berth, per month</h2>
              <p className="max-w-[44ch] text-md text-muted">Saltmere has {berths.length} berths and pays {formatMoney(1.9 * berths.length)} a month. No setup fee. Cancel from Settings and keep your records as a spreadsheet.</p>
              <a href="#/examples/today" className={buttonClass({ variant: "secondary", size: "lg", className: "w-fit" })}>Open the sample marina</a>
            </div>
            <Accordion className="self-start" items={[{ title: "Do we need new hardware?", content: "No. Tide times come from your nearest gauge. Shore power alerts need meters that report readings; without them, everything else still works." }, { title: "Can we bring our berth plan?", content: "Yes. Send a drawing or a spreadsheet with lengths and depths, and we set it up with you on a call." }, { title: "What happens if the internet drops?", content: "Today's plan and arrivals stay readable. Changes you make are sent when the connection returns." }]} />
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 py-8 text-muted sm:px-8"><p>Quayside is an invented product, made to show these components.</p><a href="#/" className="hover:underline pointer-coarse:py-3">Back to the gallery</a></div>
      </footer>
    </div>
  );
}
