/**
 * FileUpload: choose or drop files, with limits stated before choosing.
 * - Dropping is an extra; the button always works, including by keyboard.
 * - Rejected files are named with the reason, and accepted ones are kept.
 */
import * as React from "react";
import { FileText, X } from "lucide-react";
import { buttonClass } from "./button";
import { cn } from "./cn";
import { labelClass } from "./field";
import { Notice } from "./status";

const size = (bytes: number) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${(bytes / 1e6).toFixed(1)} MB`);

export function FileUpload({ label, help, accept, maxBytes = 10e6, files, onFilesChange }: { label: string; help: string; accept: string[]; maxBytes?: number; files: File[]; onFilesChange: (files: File[]) => void }) {
  const id = React.useId();
  const [over, setOver] = React.useState(false);
  const [rejected, setRejected] = React.useState<string[]>([]);
  const add = (list: FileList | null) => {
    if (!list?.length) return;
    const problems: string[] = [];
    const accepted = [...list].filter((file) => {
      if (!accept.some((ending) => file.name.toLowerCase().endsWith(ending))) problems.push(`${file.name} isn't one of ${accept.join(", ")}`);
      else if (file.size > maxBytes) problems.push(`${file.name} is ${size(file.size)}; the limit is ${size(maxBytes)}`);
      else return true;
      return false;
    });
    setRejected(problems);
    if (accepted.length) onFilesChange([...files, ...accepted]);
  };
  return (
    <div className="grid gap-2">
      <div className="grid gap-0.5">
        <span className={labelClass}>{label}</span>
        <span id={`${id}-help`} className="text-muted">{help}</span>
      </div>
      <div
        onDragOver={(event) => { event.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => { event.preventDefault(); setOver(false); add(event.dataTransfer.files); }}
        className={cn("flex flex-wrap items-center gap-3 rounded-md border border-dashed border-line-control p-4 transition-colors", over && "border-solid border-accent bg-accent-soft")}
      >
        <input id={id} type="file" multiple accept={accept.join(",")} aria-label={`${label}: choose files`} aria-describedby={`${id}-help`} className="peer sr-only" onChange={(event) => { add(event.target.files); event.target.value = ""; }} />
        <label htmlFor={id} className={buttonClass({ variant: "secondary", className: "cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent" })}>Choose files</label>
        <span className="text-muted pointer-coarse:hidden">or drop them here</span>
      </div>
      {rejected.length > 0 && <Notice tone="danger" title={rejected.length === 1 ? "One file wasn't added" : `${rejected.length} files weren't added`}>{rejected.map((reason) => <p key={reason}>{reason}</p>)}</Notice>}
      {files.length > 0 && (
        <ul className="divide-y divide-line">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="flex items-center gap-3 py-2">
              <FileText aria-hidden="true" className="size-4 shrink-0 text-muted" />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="text-muted tabular-nums">{size(file.size)}</span>
              <button type="button" aria-label={`Remove ${file.name}`} onClick={() => { onFilesChange(files.filter((_, i) => i !== index)); document.getElementById(id)?.focus(); }} className="grid size-8 place-items-center rounded-md text-muted hover:tint hover:text-fg pointer-coarse:size-11"><X aria-hidden="true" className="size-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
