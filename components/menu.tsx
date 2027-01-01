/**
 * Menu: a short list of actions. Popover: small related controls or detail.
 * - Choosing a value is a Select. Going somewhere is a list of links.
 * - Order by use. Destructive items go last, after a separator; confirmation carries the red.
 */
import * as React from "react";
import { Menu as Base } from "@base-ui/react/menu";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "./cn";
import { optionClass, popupClass } from "./popup";

export type MenuEntry = { label: string; icon?: React.ReactNode; shortcut?: string; onSelect: () => void; disabled?: boolean } | "separator";

export function Menu({ trigger, items, align = "end" }: { trigger: React.ReactElement; items: MenuEntry[]; align?: "start" | "end" }) {
  return (
    <Base.Root>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Positioner sideOffset={4} align={align} className="z-40">
          <Base.Popup className={cn(popupClass, "min-w-48 p-1")}>
            {items.map((item, index) =>
              item === "separator" ? (
                <Base.Separator key={index} className="forced-color-adjust-none my-1 h-px bg-line" />
              ) : (
                <Base.Item key={item.label} disabled={item.disabled} onClick={item.onSelect} className={optionClass}>
                  {item.icon && <span aria-hidden="true" className="text-muted">{item.icon}</span>}
                  <span className="flex-1">{item.label}</span>
                  {item.shortcut && <span className="pl-4 text-xs text-muted">{item.shortcut}</span>}
                </Base.Item>
              ),
            )}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

export function Popover({ trigger, title, children, align = "start", className }: { trigger: React.ReactElement; title: string; children: React.ReactNode; align?: "start" | "center" | "end"; className?: string }) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner sideOffset={6} align={align} collisionPadding={16} className="z-40">
          <BasePopover.Popup className={cn(popupClass, "w-80 max-w-[calc(100vw-2rem)] p-4", className)}>
            <BasePopover.Title className="mb-3 font-semibold">{title}</BasePopover.Title>
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
