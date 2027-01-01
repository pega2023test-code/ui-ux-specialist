import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom sizes so `text-md` and `text-fg` don't cancel each other.
const merge = extendTailwindMerge({
  extend: {
    theme: { text: ["md", "display"], shadow: ["float"] },
  },
});

export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs));
