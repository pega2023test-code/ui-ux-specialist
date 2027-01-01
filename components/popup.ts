/** Shared look for anything that floats from a trigger: menus, selects, popovers. */
export const popupClass =
  "origin-(--transform-origin) rounded-md border border-line bg-raised text-sm text-fg shadow-float outline-none transition-[opacity,scale] duration-base ease-enter data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-fast data-ending-style:ease-exit data-starting-style:scale-98 data-starting-style:opacity-0";

export const optionClass =
  "flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1.5 outline-none select-none data-disabled:text-subtle data-highlighted:tint pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0";
