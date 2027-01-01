import * as React from "react";
import { Button } from "../components/button";
import { Checkbox, Switch } from "../components/choice";
import { ConfirmDialog } from "../components/dialog";
import { Field, Input, InputWithUnit, useAfterPress } from "../components/field";
import { FileUpload } from "../components/file-upload";
import { PageHeader } from "../components/navigation";
import { Select } from "../components/select";
import { toast } from "../components/toast";
import { MarinaShell, Page } from "./shell";

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} className="grid gap-x-12 gap-y-6 border-t border-line pt-8 lg:grid-cols-[16rem_minmax(0,32rem)]">
      <div className="grid content-start gap-1"><h2 id={id} className="text-md font-semibold">{title}</h2><p className="max-w-prose text-muted">{description}</p></div>
      <div className="grid content-start gap-6">{children}</div>
    </section>
  );
}

const initial = { name: "Saltmere Marina", email: "office@saltmere.example", channel: "80", rate: "2.85", sundays: false };

export function SettingsScreen() {
  const [saved, setSaved] = React.useState(initial);
  const [form, setForm] = React.useState(initial);
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; rate?: string }>({});
  const [pending, setPending] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);
  const [alerts, setAlerts] = React.useState({ tide: true, power: true, digest: false });
  const [closed, setClosed] = React.useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const check = (values: typeof form) => ({
    name: values.name.trim() ? undefined : "Enter the name customers know",
    email: /^\S+@\S+\.\S+$/.test(values.email.trim()) ? undefined : "Enter an address like office@marina.com",
    rate: Number(values.rate.replace(",", ".")) > 0 ? undefined : "Enter a price above 0, such as 2.85",
  });
  const set = (change: Partial<typeof form>) => {
    const next = { ...form, ...change };
    setForm(next);
    const found = check(next);
    setErrors((current) => ({ name: current.name && found.name, email: current.email && found.email, rate: current.rate && found.rate }));
  };
  const checkOnBlur = useAfterPress((field: "name" | "email" | "rate") => setErrors((current) => ({ ...current, [field]: check(form)[field] })));
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const found = check(form);
    setErrors(found);
    const first = (["name", "email", "rate"] as const).find((field) => found[field]);
    if (first) return document.getElementById(`settings-${first}`)?.focus();
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSaved(form);
    setPending(false);
    toast({ title: "Marina details saved" });
  };
  React.useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  return (
    <MarinaShell>
      <Page>
        <PageHeader title="Settings" />
        <form noValidate onSubmit={save} className="contents">
          <Section title="Marina" description="Shown on invoices, letters and the booking page.">
            <Field label="Name" error={errors.name}><Input id="settings-name" value={form.name} onChange={(event) => set({ name: event.target.value })} onBlur={() => checkOnBlur("name")} /></Field>
            <Field label="Reply address" help="Replies to invoices and letters arrive here." error={errors.email}><Input id="settings-email" type="email" autoComplete="email" value={form.email} onChange={(event) => set({ email: event.target.value })} onBlur={() => checkOnBlur("email")} /></Field>
            <Select label="VHF channel" className="max-w-40" value={form.channel} onValueChange={(channel) => set({ channel })} options={["9", "11", "12", "14", "37A", "68", "80"].map((channel) => ({ value: channel, label: `Channel ${channel}` }))} />
            <Field label="Price per metre, per night" help="Applies to new bookings only." error={errors.rate}><InputWithUnit id="settings-rate" before="€" inputMode="decimal" value={form.rate} onChange={(event) => set({ rate: event.target.value })} onBlur={() => checkOnBlur("rate")} className="max-w-40" /></Field>
            <Checkbox label="Allow arrivals on Sundays" help="The office is closed, so skippers use the gate code." checked={form.sundays} onCheckedChange={(sundays) => set({ sundays })} />
            <div className="flex items-center gap-3">
              <Button type="submit" pending={pending}>Save changes</Button>
              {dirty && !pending && <Button variant="ghost" onClick={() => { setForm(saved); setErrors({}); }}>Discard</Button>}
              <span aria-live="polite" className="text-muted">{dirty && !pending ? "Unsaved changes" : ""}</span>
            </div>
          </Section>
        </form>
        <Section title="Alerts" description="Sent to you by text. Changes apply straight away.">
          <Switch label="Tide conflicts" help="When a boat is due while the entrance is too shallow" checked={alerts.tide} onCheckedChange={(tide) => setAlerts({ ...alerts, tide })} />
          <Switch label="Power left on" help="When a berth empties but its meter keeps running" checked={alerts.power} onCheckedChange={(power) => setAlerts({ ...alerts, power })} />
          <Switch label="Evening summary" help="Tomorrow's arrivals and departures, at 18:00" checked={alerts.digest} onCheckedChange={(digest) => setAlerts({ ...alerts, digest })} />
        </Section>
        <Section title="Documents" description="Attached to every new booking confirmation.">
          <FileUpload label="Marina rules and site map" help="PDF or PNG, up to 10 MB each" accept={[".pdf", ".png"]} files={files} onFilesChange={setFiles} />
        </Section>
        <Section title="Season" description={closed ? "The 2026 season is closed. Bookings are read-only." : "The 2026 season is open until 31 October."}>
          <div className="grid justify-items-start gap-3">
            <p className="max-w-prose text-muted">Closing the season cancels every booking after today and emails the owners.</p>
            <ConfirmDialog trigger={<Button variant="secondary" disabled={closed}>{closed ? "Season closed" : "Close the season"}</Button>} title="Close the 2026 season?" description="23 future bookings will be cancelled and their owners emailed now. This can't be undone." confirmLabel="Close season" onConfirm={async () => { await new Promise((resolve) => setTimeout(resolve, 700)); setClosed(true); }} />
          </div>
        </Section>
      </Page>
    </MarinaShell>
  );
}
