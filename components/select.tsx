/**
 * Select: one of roughly 6-15 options.
 * - 2-5 options: RadioGroup or SegmentedControl. More than 15: Combobox.
 * - Don't preselect a value that people might submit by accident; use `placeholder`.
 */
import { Select as Base } from "@base-ui/react/select";
import { Field as BaseField } from "@base-ui/react/field";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "./cn";
import { controlClass, FieldError, FieldHelp, labelClass, OptionalMark, type FieldTextProps } from "./field";
import { optionClass, popupClass } from "./popup";

export type Option = { value: string; label: string; disabled?: boolean };

export type SelectProps = FieldTextProps & {
  options: Option[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  /** Keeps the label for screen readers only. Use in toolbars where the value explains itself. */
  hideLabel?: boolean;
};

export function Select({ label, help, error, optional, className, options, value, defaultValue, onValueChange, placeholder = "Choose", name, disabled, hideLabel }: SelectProps) {
  return (
    <BaseField.Root invalid={Boolean(error)} name={name} disabled={disabled} className={cn("grid content-start gap-2", className)}>
      <Base.Root items={options} value={value} defaultValue={defaultValue} onValueChange={(next) => next !== null && onValueChange?.(next as string)}>
        <div className={hideLabel ? "sr-only" : "grid gap-0.5"}>
          <Base.Label className={cn(labelClass, "w-fit")}>
            {label}
            {optional && <OptionalMark />}
          </Base.Label>
          {help && <FieldHelp>{help}</FieldHelp>}
        </div>
        <Base.Trigger className={cn(controlClass, "flex cursor-default items-center justify-between gap-2 text-left")}>
          <Base.Value placeholder={placeholder} className="truncate data-placeholder:text-subtle" />
          <Base.Icon className="text-muted"><ChevronsUpDown aria-hidden="true" className="size-4" /></Base.Icon>
        </Base.Trigger>
        <Base.Portal>
          <Base.Positioner sideOffset={4} alignItemWithTrigger={false} className="z-40">
            <Base.Popup className={cn(popupClass, "max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto p-1")}>
              <Base.List>
                {options.map((option) => (
                  <Base.Item key={option.value} value={option.value} disabled={option.disabled} className={cn(optionClass, "justify-between")}>
                    <Base.ItemText>{option.label}</Base.ItemText>
                    <Base.ItemIndicator><Check aria-hidden="true" /></Base.ItemIndicator>
                  </Base.Item>
                ))}
              </Base.List>
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
      <FieldError>{error}</FieldError>
    </BaseField.Root>
  );
}
