/**
 * Tooltip: a short name or shortcut for a control, on hover and keyboard focus.
 * - Never the only place for information someone needs: touch users won't see it.
 * - No links or buttons inside. Use Popover for that.
 */
import * as React from "react";
import { Tooltip as Base } from "@base-ui/react/tooltip";

/** Wrap the app once, so moving between neighbouring tooltips has no delay. */
export const TooltipProvider = Base.Provider;

export function Tooltip({ content, side = "top", children }: { content: React.ReactNode; side?: "top" | "bottom" | "left" | "right"; children: React.ReactElement }) {
  return (
    <Base.Root>
      <Base.Trigger render={children} />
      <Base.Portal>
        <Base.Positioner side={side} sideOffset={6} className="z-50">
          <Base.Popup className="forced-color-adjust-none max-w-64 rounded-sm bg-action px-2 py-1 text-xs text-on-action transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0">
            {content}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
