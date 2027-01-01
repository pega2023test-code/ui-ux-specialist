/**
 * SidePanel: view or edit one item while its list stays in place.
 * - Give the open item a URL so it can be linked and Back closes it.
 * - Full width on phones. Put the main action in `footer`, which stays visible.
 */
import * as React from "react";
import { Dialog as Base } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "./cn";
import { backdropClass } from "./dialog";

export function SidePanel({ open, onOpenChange, title, description, children, footer, className }: { open: boolean; onOpenChange: (open: boolean) => void; title: React.ReactNode; description?: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode; className?: string }) {
  return (
    <Base.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Base.Portal>
        <Base.Backdrop className={backdropClass} />
        <Base.Popup className={cn("fixed inset-y-0 right-0 z-40 flex w-full flex-col border-line bg-raised shadow-float outline-none transition-[translate,opacity] duration-slow ease-enter data-ending-style:translate-x-8 data-ending-style:opacity-0 data-ending-style:duration-base data-ending-style:ease-exit data-starting-style:translate-x-8 data-starting-style:opacity-0 sm:max-w-md sm:border-l", className)}>
          <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
            <div className="grid gap-0.5">
              <Base.Title className="text-lg font-semibold">{title}</Base.Title>
              {description && <Base.Description className="text-muted">{description}</Base.Description>}
            </div>
            <Base.Close aria-label="Close" className="-mr-2 grid size-9 shrink-0 place-items-center rounded-md text-muted hover:tint hover:text-fg pointer-coarse:size-11">
              <X aria-hidden="true" className="size-4" />
            </Base.Close>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">{children}</div>
          {footer && <footer className="flex flex-wrap gap-2 border-t border-line px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</footer>}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
