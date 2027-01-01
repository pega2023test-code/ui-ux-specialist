/**
 * Checkbox, RadioGroup and Switch.
 * - Checkbox: applies when the form is saved, or picks several of a few.
 * - RadioGroup: one of 2-5, all visible.
 * - Switch: takes effect immediately, with no Save button.
 * - Word labels positively. The whole row is the click target.
 */
import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { Check, CircleAlert, Minus } from "lucide-react";
import { cn } from "./cn";
import { labelClass } from "./field";

const boxClass =
  "forced-color-adjust-none grid size-4.5 shrink-0 place-items-center border border-line-control bg-surface text-on-action transition-colors group-hover:border-muted data-checked:border-action data-checked:bg-action data-indeterminate:border-action data-indeterminate:bg-action data-disabled:opacity-50";

type CheckboxProps = { checked?: boolean; defaultChecked?: boolean; indeterminate?: boolean; onCheckedChange?: (checked: boolean) => void; disabled?: boolean; name?: string; className?: string };

/** The bare box, for table rows. Always pass `label`; it is read by screen readers. */
export function CheckboxControl({ label, className, onCheckedChange, ...props }: CheckboxProps & { label?: string }) {
  return (
    <BaseCheckbox.Root {...props} aria-label={label} onCheckedChange={(next) => onCheckedChange?.(next)} className={cn(boxClass, "relative rounded-sm", label && "before:absolute before:-inset-3.5", className)}>
      <BaseCheckbox.Indicator>
        {props.indeterminate ? <Minus aria-hidden="true" strokeWidth={3} className="size-3" /> : <Check aria-hidden="true" strokeWidth={3} className="size-3" />}
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}

export function Checkbox({ label, help, className, ...props }: CheckboxProps & { label: React.ReactNode; help?: React.ReactNode }) {
  return (
    <label className={cn("group flex w-fit items-start gap-3 py-1 pointer-coarse:py-3", className)}>
      <CheckboxControl {...props} className="mt-px" />
      <span className="grid gap-0.5">
        <span>{label}</span>
        {help && <span className="text-muted">{help}</span>}
      </span>
    </label>
  );
}

export type RadioOption = { value: string; label: React.ReactNode; help?: React.ReactNode; disabled?: boolean };

export function RadioGroup({ label, help, error, options, value, defaultValue, onValueChange, name, className }: { label: string; help?: string; error?: string; options: RadioOption[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; name?: string; className?: string }) {
  const id = React.useId();
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="grid gap-0.5">
        <span id={id} className={labelClass}>{label}</span>
        {help && <span id={`${id}-help`} className="text-muted">{help}</span>}
      </div>
      <BaseRadioGroup
        aria-labelledby={id}
        aria-describedby={cn(help && `${id}-help`, error && `${id}-error`) || undefined}
        aria-invalid={error ? true : undefined}
        name={name}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next as string)}
        className="grid gap-1"
      >
        {options.map((option) => (
          <label key={option.value} className="group flex w-fit items-start gap-3 py-1 has-data-disabled:text-subtle pointer-coarse:py-3">
            <Radio.Root value={option.value} disabled={option.disabled} className={cn(boxClass, "mt-px rounded-full")}>
              <Radio.Indicator className="size-1.75 rounded-full bg-on-action data-unchecked:hidden" />
            </Radio.Root>
            <span className="grid gap-0.5">
              <span>{option.label}</span>
              {option.help && <span className="text-muted">{option.help}</span>}
            </span>
          </label>
        ))}
      </BaseRadioGroup>
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-danger">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function Switch({ label, help, checked, defaultChecked, onCheckedChange, disabled, className }: { label: React.ReactNode; help?: React.ReactNode; checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; disabled?: boolean; className?: string }) {
  const id = React.useId();
  return (
    <div className={cn("flex items-start justify-between gap-6", className)}>
      <div className="grid gap-0.5">
        <label id={id} htmlFor={`${id}-control`} className={labelClass}>{label}</label>
        {help && <span id={`${id}-help`} className="max-w-prose text-muted">{help}</span>}
      </div>
      <BaseSwitch.Root
        id={`${id}-control`}
        aria-labelledby={id}
        aria-describedby={help ? `${id}-help` : undefined}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(next) => onCheckedChange?.(next)}
        disabled={disabled}
        className="forced-color-adjust-none relative inline-flex h-5.5 w-9.5 shrink-0 items-center rounded-full border border-line-control bg-surface p-0.75 transition-colors before:absolute before:-inset-3 hover:border-muted data-checked:border-action data-checked:bg-action data-disabled:opacity-50"
      >
        <BaseSwitch.Thumb className="size-3.5 rounded-full bg-muted transition-[translate,background-color] data-checked:translate-x-4 data-checked:bg-on-action" />
      </BaseSwitch.Root>
    </div>
  );
}
