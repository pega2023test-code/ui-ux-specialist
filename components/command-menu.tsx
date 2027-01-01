/**
 * CommandMenu: jump anywhere or run an action from the keyboard (Cmd/Ctrl+K).
 * - A shortcut for frequent users, never the only route to something.
 * - Include destinations and actions. Opens without animation because it is used constantly.
 */
import * as React from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { Search } from "lucide-react";
import { cn } from "./cn";
import { optionClass } from "./popup";

export type Command = { label: string; group: string; keywords?: string; icon?: React.ReactNode; onSelect: () => void };

export function CommandMenu({ commands, open, onOpenChange, placeholder = "Search or jump to", emptyText = "Nothing matches. Try another word." }: { commands: Command[]; open: boolean; onOpenChange: (open: boolean) => void; placeholder?: string; emptyText?: string }) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        // Never stack on top of a dialog that is already open.
        if (!open && document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const groups = [...new Set(commands.map((command) => command.group))].map((group) => ({ value: group, items: commands.filter((command) => command.group === group) }));

  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-scrim" />
        <Dialog.Popup aria-label="Command menu" initialFocus={inputRef} className="fixed top-[12dvh] left-1/2 z-40 w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-lg border border-line bg-raised shadow-float outline-none">
          <Autocomplete.Root open inline items={groups} autoHighlight="always" keepHighlight itemToStringValue={(command: Command) => `${command.label} ${command.keywords ?? ""}`}>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search aria-hidden="true" className="size-4 shrink-0 text-muted" />
              <Autocomplete.Input ref={inputRef} aria-label={placeholder} placeholder={placeholder} className="h-13 min-w-0 flex-1 bg-transparent text-md outline-none" />
              <Dialog.Close className="rounded-sm border border-line-strong px-1.5 py-0.5 text-xs text-muted hover:text-fg pointer-coarse:min-h-11 pointer-coarse:px-3">Close</Dialog.Close>
            </div>
            <Autocomplete.Empty><div className="px-4 py-6 text-muted">{emptyText}</div></Autocomplete.Empty>
            <Autocomplete.List className="max-h-[min(24rem,60dvh)] overflow-y-auto p-2 empty:p-0">
              {(group: { value: string; items: Command[] }) => (
                <Autocomplete.Group key={group.value} items={group.items} className="pb-2 last:pb-0">
                  <Autocomplete.GroupLabel className="px-2 py-1.5 text-xs text-muted">{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(command: Command) => (
                      <Autocomplete.Item key={command.label} value={command} onClick={() => { onOpenChange(false); command.onSelect(); }} className={cn(optionClass, "gap-3")}>
                        {command.icon && <span aria-hidden="true" className="text-muted">{command.icon}</span>}
                        {command.label}
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </Autocomplete.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
