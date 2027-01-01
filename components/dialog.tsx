/**
 * Dialog and ConfirmDialog.
 * - Dialog: a short task that must finish before continuing. Longer work gets a page.
 * - ConfirmDialog: irreversible actions only. If it can be undone, do it and offer undo.
 * - Title states the decision; the button repeats its verb: "Delete berth", never "OK".
 * - Never stack dialogs. Set `guard` when closing by accident would lose input.
 */
import * as React from "react";
import { Dialog as Base } from "@base-ui/react/dialog";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { X } from "lucide-react";
import { Button } from "./button";
import { cn } from "./cn";
import { Notice } from "./status";

export const backdropClass = "fixed inset-0 z-40 bg-scrim transition-opacity duration-slow data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-base data-ending-style:ease-exit";

// Bottom sheet on phones, centered from `sm` up.
const popupClass =
  "fixed z-40 flex max-h-[calc(100dvh-2rem)] flex-col bg-raised shadow-float outline-none transition-[opacity,scale,translate] duration-slow ease-enter data-ending-style:opacity-0 data-ending-style:duration-base data-ending-style:ease-exit data-starting-style:opacity-0 " +
  "max-sm:inset-x-0 max-sm:bottom-0 max-sm:rounded-t-lg max-sm:pb-[env(safe-area-inset-bottom)] max-sm:data-ending-style:translate-y-8 max-sm:data-starting-style:translate-y-8 " +
  "sm:top-1/2 sm:left-1/2 sm:w-[calc(100vw-4rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:border sm:border-line sm:data-ending-style:scale-98 sm:data-starting-style:scale-98";

const footerClass = "flex flex-wrap justify-end gap-2 px-6 pt-4 pb-6 max-sm:flex-col-reverse max-sm:[&>*]:w-full";

export type DialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  /** Ignore clicks outside. Escape and the close button still work. */
  guard?: boolean;
};

export function Dialog({ open, onOpenChange, trigger, title, description, children, footer, size = "md", guard }: DialogProps) {
  return (
    <Base.Root open={open} onOpenChange={(next) => onOpenChange?.(next)} disablePointerDismissal={guard}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        <Base.Backdrop className={backdropClass} />
        <Base.Popup className={cn(popupClass, { sm: "sm:max-w-sm", md: "sm:max-w-lg", lg: "sm:max-w-2xl" }[size])}>
          <header className="grid gap-1 px-6 pt-6 pr-14">
            <Base.Title className="text-lg font-semibold">{title}</Base.Title>
            {description && <Base.Description className="text-muted">{description}</Base.Description>}
          </header>
          {children && <div className="min-h-0 overflow-y-auto px-6 pt-5 pb-2">{children}</div>}
          {footer && <footer className={footerClass}>{footer}</footer>}
          <Base.Close aria-label="Close" className="absolute top-4 right-4 grid size-9 place-items-center rounded-md text-muted hover:tint hover:text-fg pointer-coarse:size-11">
            <X aria-hidden="true" className="size-4" />
          </Base.Close>
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}

/** `onConfirm` may be async. The dialog stays open while it runs, and shows the reason if it throws. */
export function ConfirmDialog({ open, onOpenChange, trigger, title, description, confirmLabel, cancelLabel = "Cancel", onConfirm }: { open?: boolean; onOpenChange?: (open: boolean) => void; trigger?: React.ReactElement; title: string; description: React.ReactNode; confirmLabel: string; cancelLabel?: string; onConfirm: () => void | Promise<void> }) {
  const [ownOpen, setOwnOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  const isOpen = open ?? ownOpen;

  // Reopening starts clean, whether the dialog or its parent controls `open`.
  React.useEffect(() => { if (isOpen) setError(undefined); }, [isOpen]);

  const change = (next: boolean) => {
    if (pending) return;
    setOwnOpen(next);
    onOpenChange?.(next);
  };
  const confirm = async () => {
    setPending(true);
    setError(undefined);
    try {
      await onConfirm();
      setOwnOpen(false);
      onOpenChange?.(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "That didn't work. Nothing was changed. Try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <AlertDialog.Root open={isOpen} onOpenChange={change}>
      {trigger && <AlertDialog.Trigger render={trigger} />}
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className={backdropClass} />
        <AlertDialog.Popup initialFocus={cancelRef} className={cn(popupClass, "sm:max-w-md")}>
          <div className="grid gap-2 px-6 pt-6 pb-2">
            <AlertDialog.Title className="text-lg font-semibold">{title}</AlertDialog.Title>
            <AlertDialog.Description className="text-muted">{description}</AlertDialog.Description>
            {error && <Notice tone="danger" title={error} className="mt-2" />}
          </div>
          <footer className={footerClass}>
            <Button ref={cancelRef} variant="secondary" disabled={pending} onClick={() => change(false)}>{cancelLabel}</Button>
            <Button variant="danger" pending={pending} onClick={confirm}>{confirmLabel}</Button>
          </footer>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
