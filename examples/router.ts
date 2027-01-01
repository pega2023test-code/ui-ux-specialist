import * as React from "react";

const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};

/** Hash routing keeps the gallery a static site. State that people may share lives in the query. */
export function useRoute() {
  const hash = React.useSyncExternalStore(subscribe, () => window.location.hash);
  const [path = "/", query = ""] = hash.replace(/^#/, "").split("?");
  return { path: path || "/", params: new URLSearchParams(query) };
}

export function navigate(path: string, params?: Record<string, string | undefined>, replace = false) {
  const query = new URLSearchParams(Object.entries(params ?? {}).filter((entry): entry is [string, string] => Boolean(entry[1]))).toString();
  const url = `#${path}${query ? `?${query}` : ""}`;
  if (replace) {
    history.replaceState(null, "", url);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else window.location.hash = url;
}
