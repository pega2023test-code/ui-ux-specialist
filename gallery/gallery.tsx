import * as React from "react";
import { Copy, Ellipsis, Pencil, Trash2 } from "lucide-react";
import { Button, buttonClass, IconButton } from "../components/button";
import { BarList, LineChart } from "../components/chart";
import { Checkbox, RadioGroup, Switch } from "../components/choice";
import { cn } from "../components/cn";
import { Combobox } from "../components/combobox";
import { CommandMenu } from "../components/command-menu";
import { Accordion, Avatar, DescriptionList, EmptyState, Steps } from "../components/content";
import { ConfirmDialog, Dialog } from "../components/dialog";
import { Field, Input, InputWithUnit, PasswordInput, Textarea } from "../components/field";
import { FileUpload } from "../components/file-upload";
import { ProgressBar, Skeleton, Spinner } from "../components/loading";
import { Menu, Popover } from "../components/menu";
import { Breadcrumbs, Pagination } from "../components/navigation";
import { Select } from "../components/select";
import { SidePanel } from "../components/side-panel";
import { Notice, StatusLabel } from "../components/status";
import { DataTable, sortRows, type Column, type Sort } from "../components/table";
import { SegmentedControl, Tabs } from "../components/tabs";
import { toast } from "../components/toast";
import { berths } from "../examples/data";
import { navigate } from "../examples/router";

const examples = [
  ["landing", "Landing page", "Opens with a working demo instead of a claim"],
  ["sign-in", "Sign in", "The real product beside a short form"],
  ["today", "Today", "Work first; a tide chart that explains the problem"],
  ["berths", "Berths", "Navigation by map, with detail alongside"],
  ["booking", "New booking", "Steps, validation, a saved draft and a clear ending"],
  ["invoices", "Invoices", "Sort, filter, select, act and undo"],
  ["letters", "Letters", "AI drafting with the result in charge"],
  ["settings", "Settings", "Saved forms, instant switches and a one-way action"],
] as const;

type Section = { id: string; title: string; file: string; note: string; body: React.ReactNode };

function Row({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="grid gap-x-8 gap-y-3 py-5 first:pt-0 last:pb-0 md:grid-cols-[8rem_minmax(0,1fr)]">
      <h3 className="pt-1.5 text-muted">{label}</h3>
      <div className={cn("flex min-w-0 flex-wrap items-center gap-3", className)}>{children}</div>
    </div>
  );
}

function PendingButton() {
  const [pending, setPending] = React.useState(false);
  React.useEffect(() => { if (!pending) return; const timer = setTimeout(() => setPending(false), 1600); return () => clearTimeout(timer); }, [pending]);
  return <Button pending={pending} onClick={() => setPending(true)}>Save changes</Button>;
}

const boatOptions = berths.filter((berth) => berth.boat).map(({ boat }) => ({ value: boat!.name, label: boat!.name, detail: `${boat!.length} m` })).sort((a, b) => a.label.localeCompare(b.label));

type Reading = { berth: string; boat: string; kwh: number; read: string };
const readings: Reading[] = [{ berth: "A2", boat: "Little Auk", kwh: 4.2, read: "10:35" }, { berth: "B3", boat: "Fulmar", kwh: 18.6, read: "10:35" }, { berth: "B8", boat: "Curlew", kwh: 9.75, read: "09:50" }, { berth: "C1", boat: "Halcyon", kwh: 112.4, read: "10:35" }];
const readingColumns: Column<Reading>[] = [
  { id: "berth", header: "Berth", cell: (row) => row.berth, sortValue: (row) => row.berth },
  { id: "boat", header: "Boat", cell: (row) => row.boat, sortValue: (row) => row.boat, className: "w-full" },
  { id: "read", header: "Last read", cell: (row) => row.read, align: "right" },
  { id: "kwh", header: "Power, kWh", cell: (row) => row.kwh.toFixed(2), sortValue: (row) => row.kwh, align: "right" },
];

function TableDemo() {
  const [sort, setSort] = React.useState<Sort>({ id: "kwh", direction: "desc" });
  const [selected, setSelected] = React.useState(new Set(["B3"]));
  const [state, setState] = React.useState("rows");
  const [density, setDensity] = React.useState("default");
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-3">
        <SegmentedControl label="Table state" value={state} onValueChange={setState} options={[{ value: "rows", label: "Rows" }, { value: "loading", label: "Loading" }, { value: "empty", label: "Empty" }]} />
        <SegmentedControl label="Density" value={density} onValueChange={setDensity} options={[{ value: "default", label: "Default" }, { value: "compact", label: "Compact" }]} />
      </div>
      <DataTable caption="Shore power readings" rows={state === "empty" ? [] : sortRows(readings, readingColumns, sort)} columns={readingColumns} getRowId={(row) => row.berth} getRowLabel={(row) => row.boat} sort={sort} onSortChange={setSort} selected={selected} onSelectedChange={setSelected} loading={state === "loading"} density={density as "default" | "compact"} empty={<EmptyState title="No readings yet" action={<Button variant="secondary" onClick={() => setState("rows")}>Read meters now</Button>}>Meters report every 15 minutes once a boat plugs in.</EmptyState>} />
    </div>
  );
}

function OverlayDemo() {
  const [panel, setPanel] = React.useState(false);
  const [command, setCommand] = React.useState(false);
  const [renaming, setRenaming] = React.useState(false);
  const [name, setName] = React.useState("C5");
  return (
    <div className="divide-y divide-line">
      <Row label="Dialog">
        <Dialog open={renaming} onOpenChange={setRenaming} guard title={`Rename berth ${name}`} description="The new name appears on the plan and on invoices." trigger={<Button variant="secondary">Rename berth</Button>} footer={<Button type="submit" form="rename">Save name</Button>}>
          <form id="rename" onSubmit={(event) => { event.preventDefault(); const next = String(new FormData(event.currentTarget).get("name")).trim(); if (next) { setName(next); setRenaming(false); toast({ title: `Berth renamed to ${next}` }); } }}><Field label="Name"><Input name="name" required defaultValue={name} /></Field></form>
        </Dialog>
        <ConfirmDialog trigger={<Button variant="secondary">Remove berth</Button>} title="Remove berth C5?" description="Its history stays on past invoices, but it can't be booked again." confirmLabel="Remove berth" onConfirm={() => new Promise((resolve) => setTimeout(resolve, 900))} />
        <ConfirmDialog trigger={<Button variant="secondary">See a failure</Button>} title="Remove berth B10?" description="Its history stays on past invoices, but it can't be booked again." confirmLabel="Remove berth" onConfirm={async () => { await new Promise((resolve) => setTimeout(resolve, 600)); throw new Error("B10 has a boat arriving today. Move Aurelie first."); }} />
      </Row>
      <Row label="Side panel">
        <Button variant="secondary" onClick={() => setPanel(true)}>Open Halcyon</Button>
        <SidePanel open={panel} onOpenChange={setPanel} title="Halcyon" description="Berth C1" footer={<Button onClick={() => setPanel(false)}>Done</Button>}><DescriptionList items={[{ label: "Owner", value: "Halden Freight" }, { label: "Length", value: "14.2 m" }, { label: "Stays until", value: "End of season" }]} /></SidePanel>
      </Row>
      <Row label="Menu, popover">
        <Menu align="start" trigger={<Button variant="secondary">Berth actions</Button>} items={[{ label: "Rename", icon: <Pencil />, onSelect: () => toast({ title: "Rename chosen" }) }, { label: "Copy link", icon: <Copy />, shortcut: "⌘C", onSelect: () => toast({ title: "Link copied" }) }, "separator", { label: "Remove", icon: <Trash2 />, onSelect: () => toast({ title: "Remove chosen" }) }]} />
        <Popover title="Show berths" trigger={<Button variant="secondary">Filter</Button>}><div className="grid"><Checkbox label="Free tonight" defaultChecked /><Checkbox label="With shore power" /><Checkbox label="Deeper than 2 m" /></div></Popover>
        <Menu align="start" trigger={<IconButton label="More actions"><Ellipsis aria-hidden="true" /></IconButton>} items={[{ label: "Print berth card", onSelect: () => toast({ title: "Berth card sent to the office printer" }) }, { label: "Close for repair", onSelect: () => toast({ title: "C5 is closed for repair" }) }]} />
      </Row>
      <Row label="Command menu">
        <Button variant="secondary" onClick={() => setCommand(true)}>Open command menu</Button>
        <span className="text-muted pointer-coarse:hidden">or press Cmd/Ctrl + K</span>
        <CommandMenu open={command} onOpenChange={setCommand} commands={examples.map(([path, label, note]) => ({ label, group: "Example screens", keywords: note, onSelect: () => navigate(`/examples/${path}`) }))} />
      </Row>
      <Row label="Toast">
        <Button variant="secondary" onClick={() => toast({ title: "Reminder sent to Halden Freight" })}>Send reminder</Button>
        <Button variant="secondary" onClick={() => toast({ title: "Curlew moved to B13", action: { label: "Undo", onClick: () => toast({ title: "Curlew is back in B8" }) } })}>Move, with undo</Button>
      </Row>
    </div>
  );
}

function UploadDemo() {
  const [files, setFiles] = React.useState([new File([new Uint8Array(412_000)], "site-map-2026.pdf")]);
  return <FileUpload label="Insurance papers" help="PDF or PNG, up to 10 MB each" accept={[".pdf", ".png"]} files={files} onFilesChange={setFiles} />;
}

function PagingDemo() {
  const [page, setPage] = React.useState(2);
  return <Pagination page={page} pageSize={25} total={1284} onPageChange={setPage} noun="stays" />;
}

const swatches: [string, string][] = [["Canvas", "bg-canvas"], ["Surface", "bg-surface"], ["Raised", "bg-raised"], ["Sunken", "bg-sunken"], ["Action", "bg-action"], ["Accent", "bg-accent"], ["Danger", "bg-danger"], ["Warning", "bg-warning"], ["Success", "bg-success"]];
const months = [["Apr", 3120], ["May", 4480], ["Jun", 6910], ["Jul", 9240], ["Aug", 8870], ["Sep", 7650], ["Oct", 2980]] as const;

const sections: Section[] = [
  { id: "color", title: "Color", file: "tokens/tokens.css", note: "Every name works in both themes. The primary action is ink, so the accent stays rare.", body: (
    <div className="grid gap-8">
      <ul className="grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-5 lg:grid-cols-9">{swatches.map(([name, className]) => <li key={name} className="grid gap-2"><span className={cn("h-14 rounded-md border border-line", className)} /><span className="text-xs">{name}</span></li>)}</ul>
      <div className="grid gap-1 text-md"><p>Text for what matters</p><p className="text-muted">Muted for what supports it</p><p className="text-subtle">Subtle for examples and hints</p></div>
    </div>) },
  { id: "type", title: "Type", file: "foundations/typography.md", note: "Seven sizes exist. A screen uses five at most, in up to three weights.", body: (
    <ul className="grid gap-5 overflow-hidden">{([["Display", "text-display font-semibold"], ["2xl, 32", "text-2xl font-semibold"], ["xl, 24", "text-xl font-semibold"], ["lg, 20", "text-lg font-semibold"], ["md, 16", "text-md"], ["sm, 14", "text-sm"], ["xs, 12", "text-xs"]] as const).map(([name, className]) => <li key={name} className="grid items-baseline gap-x-8 gap-y-1 md:grid-cols-[8rem_minmax(0,1fr)]"><span className="text-muted">{name}</span><span className={className}>High water, 19:35</span></li>)}</ul>) },
  { id: "buttons", title: "Buttons", file: "components/button.tsx", note: "One primary per view. Danger appears only on the final confirmation.", body: (
    <div className="divide-y divide-line">
      <Row label="Importance"><Button>Book berth</Button><Button variant="secondary">Save draft</Button><Button variant="ghost">Cancel</Button><Button variant="danger">Delete berth</Button></Row>
      <Row label="Size"><Button size="sm">Small</Button><Button>Medium</Button><Button size="lg">Large</Button></Row>
      <Row label="State"><PendingButton /><Button pending>Saving</Button><Button disabled>Unavailable</Button></Row>
      <Row label="Icon only"><IconButton label="Edit berth"><Pencil aria-hidden="true" /></IconButton><IconButton label="Copy link" variant="secondary"><Copy aria-hidden="true" /></IconButton></Row>
    </div>) },
  { id: "fields", title: "Fields", file: "components/field.tsx", note: "Help comes before the input. Errors say how to fix the problem.", body: (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <Field label="Boat name"><Input placeholder="Marguerite" /></Field>
      <Field label="Phone" optional help="For the gate code"><Input type="tel" autoComplete="off" /></Field>
      <Field label="Length, in metres" error="Enter the length in metres, such as 9.5"><InputWithUnit after="m" defaultValue="about ten" /></Field>
      <Field label="Password"><PasswordInput defaultValue="harbour" autoComplete="off" /></Field>
      <Field label="Berth"><Input readOnly value="C5" /></Field>
      <Field label="Invoice number"><Input disabled value="Set when saved" /></Field>
      <Field label="Note" className="sm:col-span-2"><Textarea placeholder="Arriving after dark" /></Field>
    </div>) },
  { id: "choices", title: "Choices", file: "components/choice.tsx, select.tsx, combobox.tsx", note: "The number of options picks the control: radio, then select, then combobox.", body: (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <RadioGroup label="Shore power" defaultValue="metered" options={[{ value: "metered", label: "Metered", help: "Billed on departure" }, { value: "flat", label: "Flat rate" }, { value: "none", label: "Not needed", disabled: true }]} />
      <div className="grid content-start"><Checkbox label="Allow arrivals on Sundays" defaultChecked /><Checkbox label="All pontoons" indeterminate /><Checkbox label="Text the skipper" help="Needs a phone number" /></div>
      <Select label="VHF channel" options={["9", "11", "12", "14", "68", "80"].map((channel) => ({ value: channel, label: `Channel ${channel}` }))} placeholder="Choose a channel" />
      <Combobox label="Boat" options={boatOptions} placeholder="Type a name" emptyText="No boat by that name" />
      <Switch className="sm:col-span-2" label="Tide conflicts" help="Text me when a boat is due while the entrance is too shallow" defaultChecked />
    </div>) },
  { id: "overlays", title: "Overlays", file: "components/dialog.tsx, side-panel.tsx, menu.tsx, command-menu.tsx, toast.tsx", note: "Focus moves in, stays in, and returns to where it started.", body: <OverlayDemo /> },
  { id: "navigation", title: "Navigation", file: "components/tabs.tsx, navigation.tsx", note: "One treatment for each level. The current place is marked by more than color.", body: (
    <div className="grid gap-10">
      <Tabs label="Berth C1" tabs={[{ value: "stay", label: "Stay", content: "Halcyon, until the end of the season." }, { value: "power", label: "Power", content: "112.4 kWh since 1 May." }, { value: "history", label: "History", count: 14, content: "14 earlier stays since 2023." }]} />
      <Breadcrumbs items={[{ label: "Berths", href: "#/examples/berths" }, { label: "Pontoon C", href: "#/examples/berths" }, { label: "C1" }]} />
      <Steps steps={["Boat", "Stay", "Check"]} current={1} />
      <PagingDemo />
    </div>) },
  { id: "table", title: "Table", file: "components/table.tsx", note: "Sort by header, select by row. Numbers line up on the right.", body: <TableDemo /> },
  { id: "status", title: "Status and loading", file: "components/status.tsx, loading.tsx", note: "Words and shapes carry the meaning; color only supports them.", body: (
    <div className="divide-y divide-line">
      <Row label="Labels" className="gap-x-6"><StatusLabel>Draft</StatusLabel><StatusLabel tone="info">Scheduled</StatusLabel><StatusLabel tone="success">Paid</StatusLabel><StatusLabel tone="warning">Papers missing</StatusLabel><StatusLabel tone="danger">Overdue</StatusLabel></Row>
      <Row label="Notices" className="grid"><Notice title="The gauge updates every 6 minutes" /><Notice tone="success" title="All meters are reporting" /><Notice tone="warning" title="3 people have no email address" action={<Button size="sm" variant="secondary">See who</Button>}>They won't get this letter unless you print it.</Notice><Notice tone="danger" title="We couldn't reach the tide gauge">The chart shows the forecast instead. Trying again at 10:46.</Notice></Row>
      <Row label="Loading" className="gap-8"><Spinner /><span className="grid w-48 gap-2"><Skeleton className="w-40" /><Skeleton className="w-24" /></span><ProgressBar className="w-64 max-w-full" label="Importing berths" value={31} max={42} format={(value, max) => `${value} of ${max}`} /></Row>
    </div>) },
  { id: "content", title: "Content", file: "components/content.tsx, file-upload.tsx", note: "Empty states say what belongs here and offer one way to start.", body: (
    <div className="divide-y divide-line">
      <Row label="Empty"><EmptyState className="py-0" title="No letters yet" action={<Button variant="secondary">Write a letter</Button>}>Letters you send to berth holders are kept here.</EmptyState></Row>
      <Row label="Avatar"><Avatar name="Edda Marsh" size="lg" /><Avatar name="Anselm Voss" /><Avatar name="Ines Carvalho" size="sm" /></Row>
      <Row label="Upload" className="grid"><UploadDemo /></Row>
      <Row label="Accordion" className="grid"><Accordion items={[{ title: "Do we need new hardware?", content: "No. Tide times come from your nearest gauge." }, { title: "Can we bring our berth plan?", content: "Yes, as a drawing or a spreadsheet." }]} /></Row>
    </div>) },
  { id: "charts", title: "Charts", file: "components/chart.tsx", note: "The title states the finding. Arrow keys read exact values.", body: (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div><h3 className="mb-4 font-semibold">Mooring income peaked in July</h3><LineChart label="Mooring income by month" points={months.map(([, y], x) => ({ x, y }))} xTicks={months.map((_, x) => x)} yTicks={[0, 2500, 5000, 7500, 10000]} formatX={(x) => months[x]?.[0] ?? ""} formatY={(y) => (y >= 1000 ? `€${Number((y / 1000).toFixed(2))}k` : `€${y}`)} /></div>
      <div><h3 className="mb-4 font-semibold">Pontoon C uses half the power</h3><BarList label="Power use by pontoon" items={[{ label: "Pontoon C", value: 1840 }, { label: "Pontoon B", value: 1210 }, { label: "Pontoon A", value: 630 }]} format={(value) => `${value.toLocaleString("en-GB")} kWh`} /></div>
    </div>) },
];

export function Gallery() {
  const [theme, setTheme] = React.useState(() => document.documentElement.dataset.theme ?? "system");
  const [current, setCurrent] = React.useState("examples");
  const pick = (next: string) => {
    setTheme(next);
    if (next === "system") { delete document.documentElement.dataset.theme; localStorage.removeItem("theme"); }
    else { document.documentElement.dataset.theme = next; localStorage.setItem("theme", next); }
  };
  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)), { rootMargin: "-15% 0px -75% 0px" });
    document.querySelectorAll("section[data-section]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const jump = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    const section = document.getElementById(id);
    section?.scrollIntoView();
    section?.focus({ preventScroll: true });
  };
  const links = [["examples", "Example screens"], ...sections.map((section) => [section.id, section.title])] as [string, string][];

  return (
    <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12 lg:px-8">
      <div className="top-0 hidden h-dvh flex-col justify-between overflow-y-auto py-10 lg:sticky lg:flex">
        <nav aria-label="Sections">
          <p className="px-3 pb-4 font-semibold">UI/UX specialist</p>
          <ul className="grid gap-0.5">{links.map(([id, title]) => <li key={id}><a href={`#${id}`} onClick={jump(id)} aria-current={current === id ? "true" : undefined} className={cn("block rounded-md px-3 py-1.5 text-muted hover:tint hover:text-fg", current === id && "tint font-medium text-fg")}>{title}</a></li>)}</ul>
        </nav>
      </div>
      <main id="main" className="min-w-0 px-4 pt-8 pb-24 sm:px-8 lg:px-0 lg:pt-10">
        <header className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5 pb-12">
          <div className="grid gap-3">
            <h1 className="max-w-[20ch] text-2xl font-semibold">Every part of an interface, ready to build with</h1>
            <p className="max-w-[58ch] text-md text-muted">Everything here is live. Point your coding agent at SKILL.md, and it picks the right file, builds with these parts and checks the result.</p>
          </div>
          <SegmentedControl label="Theme" value={theme} onValueChange={pick} options={[{ value: "system", label: "System" }, { value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
        </header>
        <section id="examples" data-section tabIndex={-1} aria-labelledby="examples-title" className="scroll-mt-8 pb-20 outline-none">
          <h2 id="examples-title" className="text-lg font-semibold">Example screens</h2>
          <p className="max-w-prose pb-5 text-muted">Quayside, an invented product for running a small marina. All the components, working together.</p>
          <ul className="border-t border-line-strong">
            {examples.map(([path, title, note]) => (
              <li key={path} className="border-b border-line"><a href={`#/examples/${path}`} className="group grid gap-x-8 py-3.5 hover:tint sm:grid-cols-[10rem_1fr]"><span className="text-md font-medium group-hover:underline">{title}</span><span className="text-md text-muted">{note}</span></a></li>
            ))}
          </ul>
        </section>
        {sections.map((section) => (
          <section key={section.id} id={section.id} data-section tabIndex={-1} aria-labelledby={`${section.id}-title`} className="scroll-mt-8 pb-20 outline-none">
            <div className="grid gap-1 pb-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6"><h2 id={`${section.id}-title`} className="text-lg font-semibold">{section.title}</h2><code className="font-mono text-xs break-all text-muted">{section.file}</code></div>
              <p className="max-w-prose text-muted">{section.note}</p>
            </div>
            <div className="border-t border-line-strong pt-6">{section.body}</div>
          </section>
        ))}
        <a href="#/examples/today" className={buttonClass({ variant: "secondary" })}>See them working together</a>
      </main>
    </div>
  );
}
