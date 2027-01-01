/**
 * Combobox: choose one of many by typing. Use above about 15 options.
 * - `detail` adds a second line that helps tell similar options apart.
 * - Opens on click as well as typing, so people can browse without knowing the exact words.
 */
import { Combobox as Base } from "@base-ui/react/combobox";
import { Field as BaseField } from "@base-ui/react/field";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { cn } from "./cn";
import { controlClass, FieldError, FieldHelp, labelClass, OptionalMark, type FieldTextProps } from "./field";
import { optionClass, popupClass } from "./popup";

export type ComboboxOption = { value: string; label: string; detail?: string };

export type ComboboxProps = FieldTextProps & {
  options: ComboboxOption[];
  value?: ComboboxOption | null;
  defaultValue?: ComboboxOption | null;
  onValueChange?: (value: ComboboxOption | null) => void;
  placeholder?: string;
  /** Names what is missing, for example "No boats match". */
  emptyText?: string;
};

export function Combobox({ label, help, error, optional, className, options, value, defaultValue, onValueChange, placeholder, emptyText = "No matches" }: ComboboxProps) {
  return (
    <BaseField.Root invalid={Boolean(error)} className={cn("grid content-start gap-2", className)}>
      <div className="grid gap-0.5">
        <BaseField.Label className={cn(labelClass, "w-fit")}>
          {label}
          {optional && <OptionalMark />}
        </BaseField.Label>
        {help && <FieldHelp>{help}</FieldHelp>}
      </div>
      <Base.Root items={options} value={value} defaultValue={defaultValue} onValueChange={onValueChange} isItemEqualToValue={(a, b) => a.value === b.value}>
        <Base.InputGroup className="relative">
          <Base.Input placeholder={placeholder} className={cn(controlClass, "pr-16 pointer-coarse:pr-24")} />
          <div className="absolute inset-y-0 right-1 flex items-center text-muted">
            <Base.Clear aria-label="Clear" className="grid h-full w-7 place-items-center rounded-sm hover:text-fg pointer-coarse:w-11"><X aria-hidden="true" className="size-4" /></Base.Clear>
            <Base.Trigger aria-label="Show options" className="grid h-full w-7 place-items-center rounded-sm hover:text-fg pointer-coarse:w-11"><ChevronsUpDown aria-hidden="true" className="size-4" /></Base.Trigger>
          </div>
        </Base.InputGroup>
        <Base.Portal>
          <Base.Positioner sideOffset={4} className="z-40">
            <Base.Popup className={cn(popupClass, "max-h-[min(20rem,var(--available-height))] w-(--anchor-width) overflow-y-auto")}>
              <Base.Empty><div className="px-3 py-2.5 text-muted">{emptyText}</div></Base.Empty>
              <Base.List className="p-1 empty:p-0">
                {(option: ComboboxOption) => (
                  <Base.Item key={option.value} value={option} className={cn(optionClass, "justify-between")}>
                    <span className="grid">
                      <span>{option.label}</span>
                      {option.detail && <span className="text-xs text-muted">{option.detail}</span>}
                    </span>
                    <Base.ItemIndicator><Check aria-hidden="true" /></Base.ItemIndicator>
                  </Base.Item>
                )}
              </Base.List>
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
      <FieldError>{error}</FieldError>
    </BaseField.Root>
  );
}
