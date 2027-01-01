import * as React from "react";
import { Ellipsis, Search } from "lucide-react";
import { Button, IconButton } from "../components/button";
import { DescriptionList, EmptyState } from "../components/content";
import { Dialog } from "../components/dialog";
import { Field, Input, InputWithUnit, useAfterPress } from "../components/field";
import { Menu } from "../components/menu";
import { PageHeader, Pagination } from "../components/navigation";
import { Select } from "../components/select";
import { SidePanel } from "../components/side-panel";
import { StatusLabel, type Tone } from "../components/status";
import { DataTable, sortRows, type Column, type Sort } from "../components/table";
import { toast } from "../components/toast";
import { formatDate, formatMoney, invoices as sample, type Invoice, type InvoiceStatus } from "./data";
import { navigate, useRoute } from "./router";
import { MarinaShell, Page } from "./shell";

const statuses: Record<InvoiceStatus, { label: string; tone: Tone }> = {
  overdue: { label: "Overdue", tone: "danger" },
  due: { label: "Due", tone: "neutral" },
  paid: { label: "Paid", tone: "success" },
  draft: { label: "Draft", tone: "neutral" },
};
const urgency: InvoiceStatus[] = ["overdue", "due", "draft", "paid"];
const pageSize = 10;
const today = "2026-05-14";

export function InvoicesScreen() {
  const { params } = useRoute();
  const [invoices, setInvoices] = React.useState(sample);
  const query = params.get("q") ?? "";
  const [selected, setSelected] = React.useState(new Set<string>());
  const [paying, setPaying] = React.useState<Invoice | null>(null);
  // The URL can be typed or out of date, so ignore values that don't exist.
  const status = Object.hasOwn(statuses, params.get("status") ?? "") ? (params.get("status") as InvoiceStatus) : "all";
  const [sortId = "status", direction = "asc"] = (params.get("sort") ?? "").split(".").filter(Boolean);
  const sort: Sort = { id: sortId, direction: direction === "asc" ? "asc" : "desc" };
  const update = (next: Record<string, string | undefined>, replace = false) => navigate("/examples/invoices", { ...Object.fromEntries(params), ...next }, replace);

  const remind = (ids: string[]) => {
    const before = new Map(invoices.map((invoice) => [invoice.id, invoice.reminded]));
    setInvoices((current) => current.map((invoice) => (ids.includes(invoice.id) ? { ...invoice, reminded: today } : invoice)));
    setSelected(new Set());
    toast({ title: ids.length === 1 ? `Reminder for ${ids[0]} goes out at 11:00` : `${ids.length} reminders go out at 11:00`, action: { label: "Undo", onClick: () => setInvoices((current) => current.map((invoice) => (ids.includes(invoice.id) ? { ...invoice, reminded: before.get(invoice.id) } : invoice))) } });
  };
  const open = invoices.find((invoice) => invoice.id === params.get("open"));
  const last = React.useRef(open);
  if (open) last.current = open;
  const shown = open ?? last.current;

  const columns: Column<Invoice>[] = [
    { id: "id", header: "Invoice", cell: (row) => <span className="tabular-nums">{row.id}</span>, sortValue: (row) => row.id },
    { id: "customer", header: "Customer", cell: (row) => <span>{row.customer}<span className="ml-2 text-muted">{row.boat}</span></span>, sortValue: (row) => row.customer, className: "w-full" },
    { id: "status", header: "Status", cell: (row) => <StatusLabel tone={statuses[row.status].tone}>{statuses[row.status].label}</StatusLabel>, sortValue: (row) => urgency.indexOf(row.status) },
    { id: "reminded", header: "Reminded", cell: (row) => <span className="text-muted">{row.reminded ? (row.reminded === today ? "Today" : formatDate(row.reminded)) : ""}</span> },
    { id: "due", header: "Due", cell: (row) => formatDate(row.due), sortValue: (row) => row.due, align: "right" },
    { id: "amount", header: "Amount", cell: (row) => formatMoney(row.amount), sortValue: (row) => row.amount, align: "right" },
    { id: "actions", header: "Actions", hideHeader: true, className: "w-10 px-0", cell: (row) => <Menu trigger={<IconButton size="sm" label={`Actions for ${row.id}`}><Ellipsis aria-hidden="true" /></IconButton>} items={[{ label: "Open", onSelect: () => update({ open: row.id }) }, { label: "Record payment", onSelect: () => setPaying(row), disabled: row.status === "paid" || row.status === "draft" }, { label: "Send reminder", onSelect: () => remind([row.id]), disabled: row.status !== "overdue" }]} /> },
  ];
  const text = query.trim().toLowerCase();
  const filtered = sortRows(invoices.filter((row) => (status === "all" || row.status === status) && (!text || `${row.id} ${row.customer} ${row.boat}`.toLowerCase().includes(text))), columns, sort);
  const page = Math.min(Math.max(1, Math.floor(Number(params.get("page"))) || 1), Math.max(1, Math.ceil(filtered.length / pageSize)));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const overdue = invoices.filter((row) => row.status === "overdue");
  const remindable = invoices.filter((row) => selected.has(row.id) && row.status === "overdue").map((row) => row.id);
  const clear = () => update({ q: undefined, status: undefined, page: undefined });

  return (
    <MarinaShell>
      <Page>
        <PageHeader title="Invoices" description={overdue.length ? `${formatMoney(overdue.reduce((sum, row) => sum + row.amount, 0))} is overdue across ${overdue.length} ${overdue.length === 1 ? "invoice" : "invoices"}.` : "Nothing is overdue."} />
        <div className="grid gap-4">
          <div className="flex min-h-9 flex-wrap items-center gap-3">
            {selected.size > 0 ? (
              <>
                <p aria-live="polite" className="font-medium tabular-nums">{selected.size} selected</p>
                <Button size="sm" disabled={!remindable.length} onClick={() => remind(remindable)}>{remindable.length ? `Remind ${remindable.length} overdue` : "None are overdue"}</Button>
                <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>Clear selection</Button>
              </>
            ) : (
              <>
                <div className="relative w-full sm:w-72">
                  <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
                  <Input type="search" aria-label="Search invoices" placeholder="Customer, boat or number" value={query} onChange={(event) => update({ q: event.target.value, page: undefined }, true)} className="pl-9" />
                </div>
                <Select label="Status" hideLabel className="w-40" value={status} onValueChange={(next) => update({ status: next === "all" ? undefined : next, page: undefined })} options={[{ value: "all", label: "All statuses" }, ...Object.entries(statuses).map(([value, { label }]) => ({ value, label }))]} />
              </>
            )}
          </div>
          <DataTable
            caption="Invoices"
            rows={rows}
            columns={columns}
            getRowId={(row) => row.id}
            getRowLabel={(row) => `${row.id}, ${row.customer}`}
            onRowOpen={(row) => update({ open: row.id })}
            sort={sort}
            onSortChange={(next) => update({ sort: `${next.id}.${next.direction}`, page: undefined })}
            selected={selected}
            onSelectedChange={setSelected}
            compact={(row) => (
              <span className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
                <span className="font-medium">{row.customer}</span>
                <span className="text-right font-medium tabular-nums">{formatMoney(row.amount)}</span>
                <span className="text-muted">{row.id}, due {formatDate(row.due)}</span>
                <span className="justify-self-end"><StatusLabel tone={statuses[row.status].tone}>{statuses[row.status].label}</StatusLabel></span>
              </span>
            )}
            empty={<EmptyState title={text ? `No invoices match “${query}”` : `No invoices are ${status}`} action={<Button variant="secondary" onClick={clear}>Clear search and filters</Button>}>{status !== "all" && text ? `Only ${statuses[status].label.toLowerCase()} invoices are being searched.` : "Try a customer, a boat or an invoice number."}</EmptyState>}
          />
          {filtered.length > 0 && <Pagination page={page} pageSize={pageSize} total={filtered.length} noun="invoices" onPageChange={(next) => update({ page: next === 1 ? undefined : String(next) })} />}
        </div>
      </Page>
      <SidePanel
        open={Boolean(open)}
        onOpenChange={(next) => !next && update({ open: undefined })}
        title={shown?.id}
        description={shown && `${shown.customer}, ${shown.boat}`}
        footer={shown && (shown.status === "overdue" || shown.status === "due") && <><Button onClick={() => { update({ open: undefined }); setPaying(shown); }}>Record payment</Button>{shown.status === "overdue" && <Button variant="secondary" disabled={shown.reminded === today} onClick={() => remind([shown.id])}>{shown.reminded === today ? "Reminder scheduled" : "Send reminder"}</Button>}</>}
      >
        {shown && (
          <div className="grid gap-8">
            <DescriptionList items={[{ label: "Status", value: <StatusLabel tone={statuses[shown.status].tone}>{statuses[shown.status].label}</StatusLabel> }, { label: "Issued", value: formatDate(shown.issued) }, { label: "Due", value: formatDate(shown.due) }, { label: "Reminded", value: shown.reminded ? formatDate(shown.reminded) : "Not yet" }]} />
            <table className="w-full">
              <caption className="pb-3 text-left font-semibold">Charges</caption>
              <tbody>{shown.lines.map(([name, amount]) => <tr key={name} className="border-t border-line"><th scope="row" className="py-3 pr-4 text-left font-normal">{name}</th><td className="py-3 text-right tabular-nums">{formatMoney(amount)}</td></tr>)}</tbody>
              <tfoot><tr className="border-t border-line-strong font-semibold"><th scope="row" className="py-3 text-left">Total</th><td className="py-3 text-right tabular-nums">{formatMoney(shown.amount)}</td></tr></tfoot>
            </table>
          </div>
        )}
      </SidePanel>
      <PaymentDialog invoice={paying} onClose={() => setPaying(null)} onSave={(invoice) => setInvoices((current) => current.map((row) => (row.id === invoice.id ? { ...row, status: "paid" } : row)))} />
    </MarinaShell>
  );
}

function PaymentDialog({ invoice, onClose, onSave }: { invoice: Invoice | null; onClose: () => void; onSave: (invoice: Invoice) => void }) {
  const [amount, setAmount] = React.useState("");
  const [error, setError] = React.useState<string>();
  const [pending, setPending] = React.useState(false);
  const last = React.useRef(invoice);
  if (invoice) last.current = invoice;
  React.useEffect(() => { if (invoice) { setAmount(invoice.amount.toFixed(2)); setError(undefined); } }, [invoice]);
  const check = (text: string) => {
    const value = Number(text.replace(/[€\s]/g, "").replace(",", "."));
    if (!text.trim() || Number.isNaN(value)) return "Enter the amount received, such as 120.50";
    if (invoice && Math.abs(value - invoice.amount) > 0.004) return `Enter the full ${formatMoney(invoice.amount)}. Part payments aren't supported yet.`;
  };
  const checkOnBlur = useAfterPress(() => { if (invoice && amount) setError(check(amount)); });
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending || !invoice) return;
    const problem = check(amount);
    setError(problem);
    if (problem) return document.getElementById("payment-amount")?.focus();
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    onSave(invoice);
    setPending(false);
    onClose();
    toast({ title: `${invoice.id} is paid` });
  };
  return (
    <Dialog open={Boolean(invoice)} onOpenChange={(open) => !open && !pending && onClose()} guard size="sm" title="Record payment" description={last.current && `${last.current.id}, ${last.current.customer}`} footer={<><Button variant="secondary" onClick={onClose} disabled={pending}>Cancel</Button><Button type="submit" form="payment" pending={pending}>Record payment</Button></>}>
      <form id="payment" noValidate onSubmit={submit}>
        <Field label="Amount received, in euros" error={error}><InputWithUnit id="payment-amount" before="€" inputMode="decimal" value={amount} onChange={(event) => { setAmount(event.target.value); if (error) setError(check(event.target.value)); }} onBlur={checkOnBlur} /></Field>
      </form>
    </Dialog>
  );
}
