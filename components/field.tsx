/**
 * Field: label, help, control and error, wired together for assistive technology.
 * - Labels are always visible. Placeholders only show an example format.
 * - Help sits above the control so it is read before typing.
 * - Pass `error` as a sentence that says how to fix it. Validate on blur, then on change.
 * - Wrap blur validation in `useAfterPress`. Otherwise a new error message can push the
 *   submit button away mid-click, and the click is lost.
 */
import * as React from "react";
import { Field as Base } from "@base-ui/react/field";
import { CircleAlert, Eye, EyeOff } from "lucide-react";
import { cn } from "./cn";

export type FieldTextProps = { label: React.ReactNode; help?: React.ReactNode; error?: string; optional?: boolean; className?: string };

export const labelClass = "text-sm font-medium text-fg";
export const controlClass =
  "h-9 w-full min-w-0 rounded-md border border-line-control bg-surface px-3 text-sm text-fg transition-colors hover:border-muted data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:bg-sunken data-disabled:text-muted data-readonly:bg-sunken pointer-coarse:h-11 pointer-coarse:text-md";

let pressed = false;
if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", () => { pressed = true; }, true);
  for (const end of ["pointerup", "pointercancel"]) window.addEventListener(end, () => { pressed = false; }, true);
}

/** Runs the latest `run`, waiting for a press in progress to finish so the layout can't move under it. */
export function useAfterPress<Args extends unknown[]>(run: (...args: Args) => void) {
  const latest = React.useRef(run);
  React.useEffect(() => { latest.current = run; });
  return React.useCallback((...args: Args) => {
    if (!pressed) return latest.current(...args);
    const ends = new AbortController();
    const finish = () => { ends.abort(); setTimeout(() => latest.current(...args)); };
    for (const end of ["pointerup", "pointercancel"]) window.addEventListener(end, finish, { signal: ends.signal });
  }, []);
}

export function OptionalMark() {
  return <span className="font-normal text-muted"> (optional)</span>;
}

export function FieldHelp({ children }: { children: React.ReactNode }) {
  return <Base.Description className="max-w-prose text-sm text-muted">{children}</Base.Description>;
}

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <Base.Error match className="flex items-start gap-1.5 text-sm text-danger">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </Base.Error>
  );
}

export function Field({ label, help, error, optional, className, children }: FieldTextProps & { children: React.ReactNode }) {
  return (
    <Base.Root invalid={Boolean(error)} className={cn("grid content-start gap-2", className)}>
      <div className="grid gap-0.5">
        <Base.Label className={cn(labelClass, "w-fit")}>
          {label}
          {optional && <OptionalMark />}
        </Base.Label>
        {help && <FieldHelp>{help}</FieldHelp>}
      </div>
      {children}
      <FieldError>{error}</FieldError>
    </Base.Root>
  );
}

export function Input({ className, ...props }: Omit<React.ComponentProps<"input">, "className"> & { className?: string }) {
  return <Base.Control {...props} className={cn(controlClass, className)} />;
}

/** Input with a fixed unit or symbol, such as € or "m". The unit is part of the label for screen readers, so name it there too. */
export function InputWithUnit({ before, after, className, ...props }: React.ComponentProps<typeof Input> & { before?: string; after?: string }) {
  return (
    <div className={cn("relative flex items-center", className)}>
      {before && <span aria-hidden="true" className="pointer-events-none absolute left-3 text-muted">{before}</span>}
      <Input {...props} className={cn(before && "pl-8", after && "pr-9", "tabular-nums")} />
      {after && <span aria-hidden="true" className="pointer-events-none absolute right-3 text-muted">{after}</span>}
    </div>
  );
}

export function Textarea({ className, rows = 4, ...props }: Omit<React.ComponentProps<"textarea">, "className"> & { className?: string }) {
  return <Base.Control {...(props as React.ComponentProps<typeof Base.Control>)} render={<textarea rows={rows} />} className={cn(controlClass, "h-auto min-h-20 resize-y py-2 leading-normal pointer-coarse:h-auto", className)} />;
}

/** Password with a show/hide control. Pasting stays allowed so password managers work. */
export function PasswordInput(props: Omit<React.ComponentProps<typeof Input>, "type">) {
  const [visible, setVisible] = React.useState(false);
  return (
    <div className="relative">
      <Input autoComplete="current-password" spellCheck={false} autoCapitalize="none" {...props} type={visible ? "text" : "password"} className={cn("pr-11", props.className)} />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible(!visible)}
        className="absolute inset-y-0 right-0 grid w-10 place-items-center rounded-md text-muted hover:text-fg pointer-coarse:w-11"
      >
        {visible ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
      </button>
    </div>
  );
}
