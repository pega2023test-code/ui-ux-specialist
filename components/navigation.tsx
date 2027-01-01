/**
 * AppShell, Breadcrumbs, Pagination and PageHeader.
 * - Desktop: sidebar. Phone: bottom bar with five places; beyond that, four and "More".
 * - Labels are words customers use. Counts only for things that need action.
 * - Current page: `aria-current` plus weight and background, never color alone.
 */
import * as React from "react";
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react";
import { Button } from "./button";
import { cn } from "./cn";
import { Popover } from "./menu";

export type NavItem = { href: string; label: string; icon: React.ReactNode; current?: boolean; count?: number };

export function AppShell({ brand, items, secondary = [], account, children }: { brand: React.ReactNode; items: NavItem[]; secondary?: NavItem[]; account?: React.ReactNode; children: React.ReactNode }) {
  const all = [...items, ...secondary];
  const bar = all.length > 5 ? all.slice(0, 4) : all;
  const more = all.slice(bar.length);
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)]">
      <a href="#main" onClick={(event) => { event.preventDefault(); document.getElementById("main")?.focus(); }} className="forced-color-adjust-none fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-action px-3 py-2 text-on-action focus:translate-y-0 pointer-coarse:py-3">Skip to content</a>
      <aside aria-label="Sidebar" className="sticky top-0 hidden h-dvh flex-col border-r border-line px-3 py-5 lg:flex">
        <div className="px-3 pb-6">{brand}</div>
        <nav aria-label="Main" className="flex flex-1 flex-col justify-between">
          <NavList items={items} />
          <NavList items={secondary} />
        </nav>
        {account && <div className="mt-3 border-t border-line px-3 pt-4">{account}</div>}
      </aside>
      <header className="flex h-14 items-center border-b border-line px-4 lg:hidden">{brand}</header>
      <main id="main" tabIndex={-1} className="min-w-0 pb-24 outline-none max-lg:**:scroll-mb-24 lg:pb-16">{children}</main>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 grid auto-cols-fr grid-flow-col border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
        {bar.map((item) => (
          <a key={item.href} href={item.href} aria-current={item.current ? "page" : undefined} className={barClass(item.current)}>
            {item.icon}
            {item.label}
          </a>
        ))}
        {more.length > 0 && (
          // The key closes the popover once a link has changed the page.
          <Popover key={all.find((item) => item.current)?.href} title="More" align="end" trigger={<button type="button" className={barClass(more.some((item) => item.current))}><Ellipsis aria-hidden="true" />More</button>}>
            <NavList items={more} />
          </Popover>
        )}
      </nav>
    </div>
  );
}

const barClass = (current?: boolean) =>
  cn("relative grid h-15 content-center justify-items-center gap-1 text-xs text-muted [&_svg]:size-5", current && "forced-color-adjust-none font-semibold text-fg before:absolute before:inset-x-4 before:top-0 before:h-0.5 before:bg-action");

function NavList({ items }: { items: NavItem[] }) {
  if (!items.length) return null;
  return (
    <ul className="grid gap-0.5">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} aria-current={item.current ? "page" : undefined} className={cn("flex h-9 items-center gap-3 rounded-md px-3 text-muted transition-colors hover:tint hover:text-fg pointer-coarse:h-11 [&_svg]:size-4", item.current && "tint font-medium text-fg")}>
            {item.icon}
            <span className="flex-1">{item.label}</span>
            {item.count ? <span className="text-xs font-medium text-fg tabular-nums">{item.count}<span className="sr-only"> need attention</span></span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PageHeader({ title, description, actions, breadcrumbs }: { title: string; description?: React.ReactNode; actions?: React.ReactNode; breadcrumbs?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="grid gap-1">
        {breadcrumbs}
        <h1 className="text-xl font-semibold">{title}</h1>
        {description && <p className="max-w-prose text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-subtle" />}
            {item.href ? <a href={item.href} className="py-1 hover:text-fg hover:underline pointer-coarse:py-3">{item.label}</a> : <span aria-current="page" className="text-fg">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({ page, pageSize, total, onPageChange, noun = "results" }: { page: number; pageSize: number; total: number; onPageChange: (page: number) => void; noun?: string }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  page = Math.min(Math.max(1, page), pages);
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1;
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-4">
      <p aria-live="polite" className="text-muted tabular-nums">{first}–{Math.min(page * pageSize, total)} of {total.toLocaleString()} {noun}</p>
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}><ChevronLeft aria-hidden="true" />Previous</Button>
        <Button variant="secondary" size="sm" disabled={page >= pages} onClick={() => onPageChange(page + 1)}>Next<ChevronRight aria-hidden="true" /></Button>
      </div>
    </nav>
  );
}
