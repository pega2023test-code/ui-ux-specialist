import * as React from "react";
import { Button, buttonClass } from "../components/button";
import { RadioGroup } from "../components/choice";
import { Combobox, type ComboboxOption } from "../components/combobox";
import { DescriptionList, Steps } from "../components/content";
import { Field, Input, InputWithUnit, Textarea, useAfterPress } from "../components/field";
import { Breadcrumbs, PageHeader } from "../components/navigation";
import { Notice } from "../components/status";
import { parseMetres } from "./berths";
import { berths, fits, formatDate, formatMoney } from "./data";
import { useRoute } from "./router";
import { MarinaShell, Page } from "./shell";

type Draft = { boat: string; owner: string; phone: string; length: string; draught: string; from: string; to: string; berth: string; power: string; note: string };
type Errors = Partial<Record<keyof Draft, string>>;
const empty: Draft = { boat: "", owner: "", phone: "", length: "", draught: "", from: "2026-05-14", to: "", berth: "", power: "metered", note: "" };
const stepFields: (keyof Draft)[][] = [["boat", "owner", "phone", "length", "draught"], ["from", "to", "berth"], []];
const known: (ComboboxOption & { draft: Partial<Draft> })[] = berths.filter((berth) => berth.boat).map((berth) => ({ value: berth.id, label: berth.boat!.name, detail: `${berth.boat!.owner}, ${berth.boat!.length} m`, draft: { boat: berth.boat!.name, owner: berth.boat!.owner, length: String(berth.boat!.length), draught: String(berth.boat!.draught) } }));
const nightly = 2.85;
const storageKey = "quayside-booking-draft";

const nightsOf = (draft: Draft) => (draft.from && draft.to ? Math.round((Date.parse(draft.to) - Date.parse(draft.from)) / 864e5) : 0);

function check(field: keyof Draft, draft: Draft): string | undefined {
  const value = draft[field].trim();
  switch (field) {
    case "boat": return value ? undefined : "Enter the name on the hull";
    case "owner": return value ? undefined : "Enter who to contact about the boat";
    case "phone": return !value || value.replace(/\D/g, "").length >= 7 ? undefined : "Enter the full number, including the area code";
    case "length":
    case "draught": {
      const metres = parseMetres(value);
      if (metres === null) return `Enter the ${field} in metres, such as ${field === "length" ? "9.5" : "1.6"}`;
      return field === "length" && metres > 15 ? "The longest berth takes 15 m" : undefined;
    }
    case "from": return !value ? "Choose an arrival date" : value < empty.from ? "Choose today or a later date" : undefined;
    case "to": return !value ? "Choose a departure date" : nightsOf(draft) < 1 ? "Choose a date after arrival" : undefined;
    case "berth": return value ? undefined : "Choose a berth";
  }
}

export function BookingScreen() {
  const { params } = useRoute();
  const [draft, setDraft] = React.useState<Draft>(() => {
    try { return { ...empty, ...JSON.parse(sessionStorage.getItem(storageKey) ?? "{}"), ...(params.get("berth") && { berth: params.get("berth")! }) }; } catch { return empty; }
  });
  const [errors, setErrors] = React.useState<Errors>({});
  const [step, setStep] = React.useState(0);
  const [pending, setPending] = React.useState(false);
  const [reference, setReference] = React.useState<string>();
  const heading = React.useRef<HTMLHeadingElement>(null);
  // Move focus once the new step is on the page. Doing it earlier fails in Safari.
  const moveFocus = React.useRef(false);
  React.useEffect(() => { if (moveFocus.current) { moveFocus.current = false; heading.current?.focus(); } }, [step, reference]);
  React.useEffect(() => { sessionStorage.setItem(storageKey, JSON.stringify(draft)); }, [draft]);

  const set = (change: Partial<Draft>) => {
    const next = { ...draft, ...change };
    setDraft(next);
    // Once a field shows an error, clear it as soon as the value is right.
    setErrors((current) => Object.fromEntries(Object.keys(current).map((key) => [key, current[key as keyof Draft] && check(key as keyof Draft, next)])));
  };
  const checkOnBlur = useAfterPress((field: keyof Draft) => { if (stepFields[step]!.includes(field) && draft[field].trim()) setErrors((current) => ({ ...current, [field]: check(field, draft) })); });
  const bind = (field: keyof Draft) => ({
    id: `booking-${field}`,
    value: draft[field],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => set({ [field]: event.target.value }),
    onBlur: () => checkOnBlur(field),
  });
  const go = (next: number) => { moveFocus.current = true; setStep(next); };

  const length = parseMetres(draft.length) ?? 0;
  const options = berths.filter((berth) => fits(berth, length, parseMetres(draft.draught) ?? 0)).sort((a, b) => a.maxLength - b.maxLength);
  // A berth picked on the plan stays in the short list, even when others fit more closely.
  const [picked] = React.useState(draft.berth);
  const listed = [...options.filter((berth) => berth.id === picked), ...options.filter((berth) => berth.id !== picked)].slice(0, 5);
  const nights = Math.max(0, nightsOf(draft));
  const mooring = length * nightly * nights;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const found: Errors = Object.fromEntries(stepFields[step]!.map((field) => [field, check(field, draft)]).filter(([, message]) => message));
    if (step === 1 && !found.berth && !options.some((berth) => berth.id === draft.berth)) found.berth = `${draft.berth} is too small or taken. Choose another berth`;
    setErrors(found);
    const first = stepFields[step]!.find((field) => found[field]);
    if (first) {
      const target = first === "berth" ? document.querySelector<HTMLElement>("[data-berths] [role=radio], [data-berths][tabindex]") : document.getElementById(`booking-${first}`);
      return target?.focus();
    }
    if (step < 2) return go(step + 1);
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    sessionStorage.removeItem(storageKey);
    moveFocus.current = true;
    setReference("QB-1187");
    setPending(false);
  };

  const summary = [
    { label: "Boat", value: draft.boat || "Not set" },
    { label: "Size", value: length ? `${length} m` : "Not set" },
    { label: "Stay", value: nights ? `${formatDate(draft.from)} to ${formatDate(draft.to)}, ${nights} ${nights === 1 ? "night" : "nights"}` : "Not set" },
    { label: "Berth", value: draft.berth || "Not set" },
  ];

  if (reference) {
    return (
      <MarinaShell>
        <Page>
          <div className="grid max-w-lg gap-8">
            <div className="grid gap-2">
              <h1 ref={heading} tabIndex={-1} className="text-xl font-semibold outline-none">{draft.boat} is booked into {draft.berth}</h1>
              <p className="text-muted">Reference {reference}. {draft.phone ? `${draft.owner} gets a text with the gate code on the morning of arrival.` : `There's no phone number, so tell ${draft.owner} the gate code in person.`}</p>
            </div>
            <DescriptionList items={[...summary.slice(1), { label: "To pay", value: formatMoney(mooring) }]} />
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => { moveFocus.current = true; setDraft(empty); setReference(undefined); setStep(0); }}>Book another boat</Button>
              <a href="#/examples/today" className={buttonClass({ variant: "secondary" })}>Back to today</a>
            </div>
          </div>
        </Page>
      </MarinaShell>
    );
  }

  return (
    <MarinaShell>
      <Page>
        <PageHeader title="New booking" breadcrumbs={<Breadcrumbs items={[{ label: "Berths", href: "#/examples/berths" }, { label: "New booking" }]} />} />
        <Steps steps={["Boat", "Stay", "Check"]} current={step} label="Booking progress" />
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,30rem)_18rem]">
          <form noValidate onSubmit={submit} className="grid gap-6">
            <h2 ref={heading} tabIndex={-1} className="text-lg font-semibold outline-none">{["Which boat is it?", "When, and where?", "Check the details"][step]}</h2>
            {step === 0 && (
              <>
                <Combobox label="Find a boat that has stayed before" optional options={known} placeholder="Boat name" emptyText="No boat by that name. Enter its details below." onValueChange={(option) => option && set((option as (typeof known)[number]).draft)} />
                <Field label="Boat name" error={errors.boat}><Input {...bind("boat")} autoComplete="off" /></Field>
                <Field label="Owner or skipper" error={errors.owner}><Input {...bind("owner")} autoComplete="off" /></Field>
                <Field label="Phone" optional help="For the gate code. Any format works." error={errors.phone}><Input {...bind("phone")} type="tel" autoComplete="off" className="max-w-60" /></Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Length, in metres" error={errors.length}><InputWithUnit {...bind("length")} after="m" inputMode="decimal" placeholder="9.5" /></Field>
                  <Field label="Draught, in metres" error={errors.draught}><InputWithUnit {...bind("draught")} after="m" inputMode="decimal" placeholder="1.6" /></Field>
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Arrives" error={errors.from}><Input {...bind("from")} type="date" min="2026-05-14" /></Field>
                  <Field label="Leaves" error={errors.to}><Input {...bind("to")} type="date" min={draft.from} /></Field>
                </div>
                {options.length ? (
                  <div data-berths>
                    <RadioGroup label="Berth" help={`${listed.length < options.length ? `${listed.length} of ${options.length}` : options.length} free for ${draft.boat}, ${listed[0]!.id === picked ? "your pick first, then the closest fit" : "closest fit first"}`} error={errors.berth} value={draft.berth} onValueChange={(berth) => set({ berth })} options={listed.map((berth) => ({ value: berth.id, label: berth.id, help: `Up to ${berth.maxLength} m, ${berth.depth} m deep, ${berth.side} side` }))} />
                  </div>
                ) : (
                  <div data-berths tabIndex={-1} className="rounded-md"><Notice tone="warning" title={`No free berth fits ${draft.boat}`}>It needs {draft.length} m and {((parseMetres(draft.draught) ?? 0) + 0.3).toFixed(1)} m of water. Check the measurements, or look again after today's departures.</Notice></div>
                )}
                <RadioGroup label="Shore power" value={draft.power} onValueChange={(power) => set({ power })} options={[{ value: "metered", label: "Metered", help: "Billed on departure" }, { value: "none", label: "Not needed" }]} />
              </>
            )}
            {step === 2 && (
              <>
                <DescriptionList items={[...summary, { label: "Contact", value: draft.phone ? `${draft.owner}, ${draft.phone}` : draft.owner }, { label: "Power", value: draft.power === "metered" ? "Metered" : "Not needed" }]} />
                <Field label="Note for the harbour team" optional><Textarea rows={3} value={draft.note} onChange={(event) => set({ note: event.target.value })} /></Field>
              </>
            )}
            <div className="flex gap-2 pt-2">
              {step > 0 && <Button variant="secondary" onClick={() => go(step - 1)} disabled={pending}>Back</Button>}
              <Button type="submit" pending={pending}>{step === 0 ? "Continue to stay" : step === 1 ? "Continue to check" : "Book berth"}</Button>
            </div>
          </form>
          <aside aria-label="Booking summary" className="grid gap-4 border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <DescriptionList items={summary} />
            <div className="border-t border-line pt-4">
              <p className="flex items-baseline justify-between"><span className="font-semibold">To pay</span><span className="text-lg font-semibold tabular-nums">{mooring ? formatMoney(mooring) : "Not set"}</span></p>
              <p className="text-muted">{nights && length ? `${length} m × ${formatMoney(nightly)} × ${nights} ${nights === 1 ? "night" : "nights"}` : `${formatMoney(nightly)} per metre, per night`}{draft.power === "metered" && ", plus power used"}</p>
            </div>
          </aside>
        </div>
      </Page>
    </MarinaShell>
  );
}
