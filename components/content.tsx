/**
 * EmptyState, Avatar, Accordion, Steps and DescriptionList.
 * - EmptyState: say what belongs here, or which filter hid it, plus one action. No illustration needed.
 * - Accordion: optional detail only. If most people need it, show it.
 * - Steps: real, ordered steps. Never show progress that hasn't happened.
 */
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "./cn";

export function EmptyState({ title, children, action, className }: { title: string; children?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid justify-items-start gap-4 py-10", className)}>
      <div className="grid gap-1">
        <p className="text-md font-semibold">{title}</p>
        {children && <p className="max-w-[48ch] text-muted">{children}</p>}
      </div>
      {action}
    </div>
  );
}

/** Pass `decorative` when the name is written next to it, so it isn't read twice. */
export function Avatar({ name, src, size = "md", decorative }: { name: string; src?: string; size?: "sm" | "md" | "lg"; decorative?: boolean }) {
  const initials = name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  return (
    <BaseAvatar.Root role={decorative ? undefined : "img"} aria-label={decorative ? undefined : name} aria-hidden={decorative || undefined} className={cn("inline-grid shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-sunken font-medium text-muted select-none", { sm: "size-6 text-[0.625rem]", md: "size-9 text-xs", lg: "size-14 text-md" }[size])}>
      {src && <BaseAvatar.Image src={src} alt="" className="size-full object-cover" />}
      <BaseAvatar.Fallback>{initials}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

export function Accordion({ items, className }: { items: { title: string; content: React.ReactNode }[]; className?: string }) {
  return (
    <BaseAccordion.Root multiple className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => (
        <BaseAccordion.Item key={item.title} value={item.title}>
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className="group flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left font-medium">
              {item.title}
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted transition-transform duration-base group-data-panel-open:rotate-180" />
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-base data-ending-style:h-0 data-starting-style:h-0">
            <div className="max-w-prose pb-4 text-muted">{item.content}</div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}

export function Steps({ steps, current, label = "Progress" }: { steps: string[]; current: number; label?: string }) {
  return (
    <nav aria-label={label}>
      <p className="text-muted sm:hidden">Step {current + 1} of {steps.length}: <span className="font-medium text-fg">{steps[current]}</span></p>
      <ol className="hidden items-center gap-3 sm:flex">
        {steps.map((step, index) => {
          const done = index < current;
          return (
            <li key={step} aria-current={index === current ? "step" : undefined} className={cn("flex items-center gap-2 text-muted", index === current && "font-medium text-fg")}>
              {index > 0 && <span aria-hidden="true" className="forced-color-adjust-none mr-1 h-px w-6 bg-line-strong" />}
              <span aria-hidden="true" className={cn("grid size-5.5 place-items-center rounded-full border border-line-control text-xs tabular-nums", index === current && "forced-color-adjust-none border-action bg-action text-on-action", done && "border-action text-fg")}>
                {done ? <Check className="size-3" strokeWidth={2.5} /> : index + 1}
              </span>
              {step}
              {done && <span className="sr-only">(done)</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function DescriptionList({ items, className }: { items: { label: string; value: React.ReactNode }[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-[minmax(6rem,auto)_1fr] gap-x-6 gap-y-3", className)}>
      {items.map((item) => (
        <React.Fragment key={item.label}>
          <dt className="text-muted">{item.label}</dt>
          <dd className="min-w-0 break-words tabular-nums">{item.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
