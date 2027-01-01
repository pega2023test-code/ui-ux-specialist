import * as React from "react";
import { FileText, MapPinned, ReceiptText, Settings, Sun } from "lucide-react";
import { Avatar } from "../components/content";
import { CommandMenu } from "../components/command-menu";
import { AppShell } from "../components/navigation";
import { berths } from "./data";
import { navigate, useRoute } from "./router";

export function Wordmark({ place }: { place?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 fill-fg"><path d="M0 9h20v2.5H0zM2 2h2v7H2zM9 2h2v7H9zM16 2h2v7h-2zM5.500 11.500h2v6.500h-2zM12.500 11.500h2v6.500h-2z" /></svg>
      <span className="grid leading-tight">
        <span className="text-md font-semibold tracking-tight">Quayside</span>
        {place && <span className="text-xs text-muted max-lg:sr-only">{place}</span>}
      </span>
    </span>
  );
}

const pages = [
  { path: "/examples/today", label: "Today", icon: <Sun aria-hidden="true" /> },
  { path: "/examples/berths", label: "Berths", icon: <MapPinned aria-hidden="true" /> },
  { path: "/examples/invoices", label: "Invoices", icon: <ReceiptText aria-hidden="true" /> },
  { path: "/examples/letters", label: "Letters", icon: <FileText aria-hidden="true" /> },
];
const settings = { path: "/examples/settings", label: "Settings", icon: <Settings aria-hidden="true" /> };

export function MarinaShell({ children, attention = 3 }: { children: React.ReactNode; attention?: number }) {
  const { path } = useRoute();
  const [open, setOpen] = React.useState(false);
  const toItem = (page: (typeof pages)[number] | typeof settings) => ({ ...page, count: page.path === "/examples/today" ? attention : undefined, href: `#${page.path}`, current: path === page.path || (page.path === "/examples/berths" && path === "/examples/booking") });
  return (
    <AppShell
      brand={<Wordmark place="Saltmere Marina" />}
      items={pages.map(toItem)}
      secondary={[toItem(settings)]}
      account={<div className="flex items-center gap-3"><Avatar name="Edda Marsh" decorative /><span className="grid leading-snug"><span className="font-medium">Edda Marsh</span><span className="text-xs text-muted">Harbour office</span></span></div>}
    >
      {children}
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        placeholder="Find a boat, berth or page"
        emptyText="Nothing matches. Try a boat, a berth or an action."
        commands={[
          ...[...pages, settings].map((page) => ({ label: page.label, group: "Go to", icon: page.icon, onSelect: () => navigate(page.path) })),
          { label: "New booking", group: "Actions", keywords: "add berth arrival", onSelect: () => navigate("/examples/booking") },
          ...berths.filter((berth) => berth.boat).map((berth) => ({ label: `${berth.boat!.name}, ${berth.id}`, group: "Boats", keywords: berth.boat!.owner, onSelect: () => navigate("/examples/berths", { berth: berth.id }) })),
        ]}
      />
    </AppShell>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-8 px-4 pt-6 sm:px-8 lg:pt-10">{children}</div>;
}
