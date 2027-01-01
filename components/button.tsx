/**
 * Button: starts an action. For navigation use <a className={buttonClass()}>.
 * - One `primary` per view. `secondary` for alternatives, `ghost` for toolbars and rows.
 * - `danger` is for the final confirmation only (patterns/overlays.md).
 * - Label with verb + object. `pending` keeps the width and focus, and blocks repeat clicks.
 * - Avoid `disabled` for incomplete forms: let people submit and show what is missing.
 */
import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { cn } from "./cn";
import { Spinner } from "./loading";
import { Tooltip } from "./tooltip";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "forced-color-adjust-none bg-action text-on-action hover:bg-action-hover",
  secondary: "border border-line-strong bg-surface text-fg hover:tint",
  ghost: "text-fg hover:tint",
  danger: "forced-color-adjust-none bg-danger text-on-danger hover:bg-danger-hover",
};
const sizes: Record<Size, string> = {
  sm: "h-8 px-2.5 text-sm",
  md: "h-9 px-3.5 text-sm",
  lg: "h-11 px-5 text-md",
};

export function buttonClass({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none transition-colors pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0",
    "data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 aria-busy:cursor-progress",
    variants[variant],
    sizes[size],
    className,
  );
}

export type ButtonProps = Omit<React.ComponentProps<"button">, "className"> & {
  variant?: Variant;
  size?: Size;
  /** Work is in progress. Announced as busy; the label stays readable to screen readers. */
  pending?: boolean;
  className?: string;
};

export function Button({ variant, size, pending = false, disabled, className, children, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      disabled={disabled || pending}
      focusableWhenDisabled={pending}
      aria-busy={pending || undefined}
      className={buttonClass({ variant, size, className })}
    >
      <span className={cn("inline-flex items-center gap-2", pending && "opacity-0")}>{children}</span>
      {pending && <Spinner className="absolute" />}
    </BaseButton>
  );
}

/** Icon-only button. `label` is required: it names the control and appears as its tooltip. */
export function IconButton({ label, variant = "ghost", size = "md", className, ...props }: ButtonProps & { label: string }) {
  const square = { sm: "w-8", md: "w-9", lg: "w-11" }[size];
  return (
    <Tooltip content={label}>
      <Button {...props} aria-label={label} variant={variant} size={size} className={cn("px-0 pointer-coarse:min-w-11", square, className)} />
    </Tooltip>
  );
}
