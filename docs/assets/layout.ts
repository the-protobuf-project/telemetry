// Shared by the diagram sources: places boxes in columns and rows and joins
// them with arrows. Not a diagram itself.

import { box, boxWidth, INK, line, type Hue, type LineOptions, zone } from "./kit/diagram.ts";

export interface Item {
  id: string;
  name: string;
  note?: string;
  col: number;
  /** Row, in units of one row height; fractions centre a box between rows. */
  row: number;
  hue?: Hue;
}

export interface Zone {
  from: number;
  to: number;
  top: number;
  bottom: number;
  label: string;
  /** Extra space above the first row, for a nested zone's label. */
  lift?: number;
}

export type Edge = [from: string, to: string, label?: string, options?: LineOptions];

export interface Graph {
  items: Item[];
  edges: Edge[];
  zones?: Zone[];
  gap?: number;
  /** The gap after each column, where it differs from gap. */
  gaps?: number[];
  /** The least width of each column. */
  colMin?: number[];
  rowHeight?: number;
  /** Space above row 0. */
  top?: number;
}

/** Draws the graph and returns its body and size. */
export function graph(g: Graph): { body: string; width: number; height: number } {
  const gap = g.gap ?? 56;
  const rh = g.rowHeight ?? 78;
  const top = g.top ?? 70;
  const cols = Math.max(...g.items.map((i) => i.col)) + 1;
  const w = Array.from({ length: cols }, (_, c) =>
    Math.max(g.colMin?.[c] ?? 0, ...g.items.filter((i) => i.col === c).map((i) => boxWidth(i.name, i.note))),
  );
  const x: number[] = [];
  w.reduce((acc, v, i) => ((x[i] = acc), acc + v + (g.gaps?.[i] ?? gap)), 24);
  const cy = (row: number) => top + row * rh;
  const by = new Map(g.items.map((i) => [i.id, i]));
  let body = "";
  for (const z of g.zones ?? []) {
    const y0 = cy(z.top) - 28 - 40 - (z.lift ?? 0);
    const y1 = cy(z.bottom) + 28 + 18;
    body += zone(x[z.from] - 16, y0, x[z.to] + w[z.to] - x[z.from] + 32, y1 - y0, z.label);
  }
  for (const [a, b, label, options] of g.edges) {
    const s = by.get(a)!;
    const t = by.get(b)!;
    body += line(x[s.col] + w[s.col], cy(s.row), x[t.col] - 2, cy(t.row), label ?? "", options);
  }
  for (const i of g.items) body += box(x[i.col], cy(i.row) - 28, w[i.col], i.hue ?? INK, i.name, i.note ?? "");
  const rows = Math.max(...g.items.map((i) => i.row));
  return { body, width: x[cols - 1] + w[cols - 1] + 40, height: cy(rows) + 28 + 40 };
}
