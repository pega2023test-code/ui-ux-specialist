/**
 * DataTable: compare, sort and act on many records (patterns/data.md).
 * - Put the identifying column first; it is the row header and opens the record.
 * - Numbers use align="right". `sortValue` makes a column sortable.
 * - `compact` renders each row as a list item when the container is narrow.
 * - The first column stays put when scrolling sideways. The header doesn't stick; use Pagination for long lists.
 * - The caller owns selection, filters and paging, so they survive edits.
 */
import * as React from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { CheckboxControl } from "./choice";
import { cn } from "./cn";
import { Skeleton } from "./loading";

export type Column<T> = { id: string; header: string; cell: (row: T) => React.ReactNode; sortValue?: (row: T) => string | number; align?: "left" | "right"; hideHeader?: boolean; className?: string };
export type Sort = { id: string; direction: "asc" | "desc" };

export type DataTableProps<T> = {
  caption: string;
  rows: T[];
  columns: Column<T>[];
  getRowId: (row: T) => string;
  /** Plain-text name of a row, used in "Select …" and "Open …" labels. */
  getRowLabel: (row: T) => string;
  onRowOpen?: (row: T) => void;
  sort?: Sort;
  onSortChange?: (sort: Sort) => void;
  selected?: Set<string>;
  onSelectedChange?: (selected: Set<string>) => void;
  loading?: boolean;
  empty?: React.ReactNode;
  density?: "default" | "compact";
  compact?: (row: T) => React.ReactNode;
};

export function sortRows<T>(rows: T[], columns: Column<T>[], sort?: Sort) {
  const value = columns.find((column) => column.id === sort?.id)?.sortValue;
  if (!sort || !value) return rows;
  const sign = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const [x, y] = [value(a), value(b)];
    return sign * (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true }));
  });
}

export function DataTable<T>({ caption, rows, columns, getRowId, getRowLabel, onRowOpen, sort, onSortChange, selected, onSelectedChange, loading, empty, density = "default", compact }: DataTableProps<T>) {
  if (!loading && rows.length === 0) return <>{empty}</>;
  const selectable = Boolean(selected && onSelectedChange);
  const ids = rows.map(getRowId);
  const chosen = ids.filter((id) => selected?.has(id)).length;
  const toggle = (list: string[], on: boolean) => {
    const next = new Set(selected);
    list.forEach((id) => (on ? next.add(id) : next.delete(id)));
    onSelectedChange?.(next);
  };
  const cellPad = density === "compact" ? "h-9 px-3" : "h-12 px-3";
  const open = (row: T, content: React.ReactNode, className?: string) =>
    onRowOpen ? <button type="button" onClick={() => onRowOpen(row)} className={cn("text-left hover:underline", className)}>{content}</button> : content;

  return (
    <div className="@container" aria-busy={loading || undefined}>
      <div className={cn("relative overflow-x-auto", compact && "hidden @2xl:block")} role="region" aria-label={caption} tabIndex={0}>
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className="border-b border-line-strong pr-3 pl-1">
                  <CheckboxControl label="Select all on this page" checked={chosen === ids.length && ids.length > 0} indeterminate={chosen > 0 && chosen < ids.length} onCheckedChange={(on) => toggle(ids, on)} />
                </th>
              )}
              {columns.map((column, index) => {
                const active = sort?.id === column.id;
                const right = column.align === "right";
                return (
                  <th key={column.id} scope="col" aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined} className={cn("h-10 border-b border-line-strong px-3 text-xs font-medium whitespace-nowrap text-muted", right && "text-right", index === 0 && "sticky left-0 z-10 bg-canvas pl-1", column.className)}>
                    {column.sortValue && onSortChange ? (
                      <button type="button" onClick={() => onSortChange({ id: column.id, direction: active && sort.direction === "asc" ? "desc" : "asc" })} className={cn("inline-flex min-h-8 items-center gap-1 hover:text-fg pointer-coarse:min-h-11 pointer-coarse:min-w-11", right && "flex-row-reverse", active && "text-fg")}>
                        {column.header}
                        {active ? sort.direction === "asc" ? <ArrowUp aria-hidden="true" className="size-3.5" /> : <ArrowDown aria-hidden="true" className="size-3.5" /> : <ChevronsUpDown aria-hidden="true" className="size-3.5 opacity-60" />}
                      </button>
                    ) : (
                      <span className={cn(column.hideHeader && "sr-only")}>{column.header}</span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 6 }, (_, row) => (
                  <tr key={row}>
                    {selectable && <td className={cn("border-b border-line", cellPad)} />}
                    {columns.map((column, index) => <td key={column.id} className={cn("border-b border-line", cellPad, index === 0 && "pl-1")}><Skeleton className={cn(["w-32", "w-24", "w-20", "w-16"][(row + index) % 4], column.align === "right" && "ml-auto")} /></td>)}
                  </tr>
                ))
              : rows.map((row) => {
                  const id = getRowId(row);
                  const isSelected = selected?.has(id);
                  const fill = isSelected ? "bg-accent-soft" : "bg-canvas group-hover:tint";
                  return (
                    <tr key={id} className="group">
                      {selectable && (
                        <td className={cn("border-b border-line pr-3 pl-1", fill)}>
                          <CheckboxControl label={`Select ${getRowLabel(row)}`} checked={isSelected} onCheckedChange={(on) => toggle([id], on)} />
                        </td>
                      )}
                      {columns.map((column, index) => {
                        const className = cn("border-b border-line whitespace-nowrap", cellPad, fill, column.align === "right" && "text-right tabular-nums", index === 0 && "sticky left-0 pl-1 text-left font-medium", column.className);
                        return index === 0 ? <th key={column.id} scope="row" className={className}>{open(row, column.cell(row))}</th> : <td key={column.id} className={className}>{column.cell(row)}</td>;
                      })}
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
      {compact && (
        <ul aria-label={caption} className="divide-y divide-line border-y border-line @2xl:hidden">
          {loading
            ? Array.from({ length: 6 }, (_, row) => <li key={row} className="grid gap-2 py-4"><Skeleton className="w-40" /><Skeleton className="w-24" /></li>)
            : rows.map((row) => <li key={getRowId(row)}>{onRowOpen ? <button type="button" onClick={() => onRowOpen(row)} className="block w-full py-3.5 text-left">{compact(row)}</button> : <div className="py-3.5">{compact(row)}</div>}</li>)}
        </ul>
      )}
    </div>
  );
}
