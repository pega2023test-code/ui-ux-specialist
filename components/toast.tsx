/**
 * Toast: confirms something whose result isn't visible, or offers undo.
 * - If the change can be seen on screen, skip the toast.
 * - Never for form errors, and never the only record of something important.
 * - With an action such as Undo it stays 10 seconds, otherwise 6. Hover and focus pause it.
 * - Render <Toaster /> once at the root, then call toast({ title }) anywhere.
 */
import { Toast as Base } from "@base-ui/react/toast";
import { X } from "lucide-react";

const manager = Base.createToastManager();

export function toast({ title, description, action, duration = action ? 10000 : 6000 }: { title: string; description?: string; action?: { label: string; onClick: () => void }; duration?: number }) {
  const id = manager.add({
    title,
    description,
    timeout: duration,
    actionProps: action && {
      children: action.label,
      onClick: () => {
        action.onClick();
        manager.close(id);
      },
    },
  });
  return id;
}

export function Toaster() {
  return (
    <Base.Provider toastManager={manager}>
      <Base.Portal>
        <Base.Viewport className="fixed inset-x-4 bottom-20 z-50 grid justify-items-center gap-2 outline-none sm:left-auto sm:w-96 lg:right-6 lg:bottom-6">
          <ToastList />
        </Base.Viewport>
      </Base.Portal>
    </Base.Provider>
  );
}

function ToastList() {
  const { toasts } = Base.useToastManager();
  return toasts.map((item) => (
    <Base.Root key={item.id} toast={item} swipeDirection={["right", "down"]} className="forced-color-adjust-none w-full rounded-md bg-action text-on-action shadow-float transition-[opacity,translate] duration-base ease-enter data-ending-style:opacity-0 data-ending-style:duration-fast data-ending-style:ease-exit data-limited:hidden data-starting-style:translate-y-3 data-starting-style:opacity-0">
      <Base.Content className="flex items-center gap-3 py-2 pr-2 pl-4">
        <div className="grid min-w-0 flex-1 gap-0.5 py-1">
          <Base.Title className="font-medium" />
          <Base.Description className="opacity-80" />
        </div>
        {item.actionProps && <Base.Action className="h-8 rounded-sm px-2 font-semibold underline underline-offset-4 focus-visible:outline-current pointer-coarse:h-11" />}
        <Base.Close aria-label="Dismiss" className="grid size-8 place-items-center rounded-sm opacity-80 hover:opacity-100 focus-visible:outline-current pointer-coarse:size-11">
          <X aria-hidden="true" className="size-4" />
        </Base.Close>
      </Base.Content>
    </Base.Root>
  ));
}
