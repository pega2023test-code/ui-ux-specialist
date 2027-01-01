/**
 * StatusLabel: the state of one record. Notice: a message about a page or section.
 * - Shape and word carry the meaning; color only supports them.
 * - Most records should be `neutral`. If everything is colored, nothing stands out.
 */
import * as React from "react";
import { Check, CircleAlert, CircleCheck, Clock, Info, TriangleAlert } from "lucide-react";
import { cn } from "./cn";

export type Tone = "neutral" | "info" | "success" | "warning" | "danger";

const label: Record<Tone, { className: string; icon?: React.ReactNode }> = {
  neutral: { className: "text-muted" },
  info: { className: "text-accent", icon: <Clock /> },
  success: { className: "text-success", icon: <Check /> },
  warning: { className: "text-warning", icon: <TriangleAlert /> },
  danger: { className: "text-danger", icon: <CircleAlert /> },
};

export function StatusLabel({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  const { className, icon } = label[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5 align-top whitespace-nowrap [&_svg]:size-3.5", className)}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}

const notice: Record<Exclude<Tone, "neutral">, { className: string; iconClass: string; icon: React.ReactNode }> = {
  info: { className: "bg-accent-soft", iconClass: "text-accent", icon: <Info /> },
  success: { className: "bg-success-soft", iconClass: "text-success", icon: <CircleCheck /> },
  warning: { className: "bg-warning-soft", iconClass: "text-warning", icon: <TriangleAlert /> },
  danger: { className: "bg-danger-soft", iconClass: "text-danger", icon: <CircleAlert /> },
};

export function Notice({ tone = "info", title, children, action, className }: { tone?: Exclude<Tone, "neutral">; title: string; children?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  const style = notice[tone];
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn("flex flex-wrap items-start gap-x-3 gap-y-2 rounded-md px-4 py-3 text-fg outline-1 -outline-offset-1 outline-transparent", style.className, className)}>
      <span aria-hidden="true" className={cn("mt-0.5 [&_svg]:size-4", style.iconClass)}>{style.icon}</span>
      <div className="grid min-w-0 flex-1 basis-48 gap-0.5">
        <p className="font-medium">{title}</p>
        {children && <div className="max-w-prose text-muted">{children}</div>}
      </div>
      {action}
    </div>
  );
}
