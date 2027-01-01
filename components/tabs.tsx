/**
 * Tabs: parallel views of one object. SegmentedControl: 2-4 modes of the same content.
 * - Keep the active tab in the URL.
 * - Tabs scroll sideways on narrow screens; they never wrap or shrink.
 */
import * as React from "react";
import { Tabs as Base } from "@base-ui/react/tabs";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { cn } from "./cn";

export function Tabs({ label, tabs, value, defaultValue, onValueChange, className }: { label: string; tabs: { value: string; label: string; count?: number; content: React.ReactNode }[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; className?: string }) {
  return (
    <Base.Root value={value} defaultValue={value === undefined ? (defaultValue ?? tabs[0]?.value) : undefined} onValueChange={(next) => onValueChange?.(next as string)} className={className}>
      <Base.List aria-label={label} className="relative flex gap-6 overflow-x-auto border-b border-line [scrollbar-width:none]">
        {tabs.map((tab) => (
          <Base.Tab key={tab.value} value={tab.value} className="flex h-10 shrink-0 items-center justify-center gap-1.5 text-muted transition-colors hover:text-fg focus-visible:-outline-offset-2 data-active:font-medium data-active:text-fg pointer-coarse:h-11 pointer-coarse:min-w-11">
            {tab.label}
            {tab.count !== undefined && <span className="font-normal text-muted tabular-nums">{tab.count}</span>}
          </Base.Tab>
        ))}
        <Base.Indicator className="forced-color-adjust-none absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-action transition-[translate,width] duration-base" />
      </Base.List>
      {tabs.map((tab) => (
        <Base.Panel key={tab.value} value={tab.value} className="pt-6">{tab.content}</Base.Panel>
      ))}
    </Base.Root>
  );
}

export function SegmentedControl({ label, options, value, onValueChange, className }: { label: string; options: { value: string; label: string }[]; value: string; onValueChange: (value: string) => void; className?: string }) {
  return (
    <ToggleGroup aria-label={label} value={[value]} onValueChange={(next) => next[0] && onValueChange(next[0] as string)} className={cn("inline-flex w-fit rounded-md border border-line-strong bg-surface p-0.5", className)}>
      {options.map((option) => (
        <Toggle key={option.value} value={option.value} className="h-7.5 rounded-[6px] px-3 whitespace-nowrap text-muted transition-colors hover:text-fg data-pressed:tint data-pressed:font-medium data-pressed:text-fg pointer-coarse:h-11">
          {option.label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
