// The three headers that carry a trace across a service boundary.

import { box, boxWidth, INK, svg, text, zone } from "./kit/diagram.ts";

type Cell = [name: string, note: string];
const parts: Cell[] = [
  ["00", "version"],
  ["4bf92f3577b34da6a3ce929d0e0e4736", "trace id, shared by every span"],
  ["00f067aa0ba902b7", "parent span id: the caller's span"],
  ["01", "flags: sampled"],
];
const tail: Cell[] = [
  ["tracestate", "vendor-specific data, passed through untouched"],
  ["baggage", "key=value pairs that travel with the request, e.g. tenant=acme"],
];

const gap = 16;
const widths = parts.map((c) => boxWidth(...c));
const rowW = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
const width = rowW + 72;
let x = 36;
let body = zone(20, 20, width - 40, 130) + text(36, 46, "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01", "label", "start");
parts.forEach((c, i) => {
  body += box(x, 70, widths[i], INK, ...c);
  x += widths[i] + gap;
});
const tw = tail.map((c) => boxWidth(...c));
const tx = (width - (tw[0] + tw[1] + gap)) / 2;
body += box(tx, 180, tw[0], INK, ...tail[0]) + box(tx + tw[0] + gap, 180, tw[1], INK, ...tail[1]);

export default svg(
  width,
  256,
  "A trace crosses a service boundary in three headers: traceparent (version, trace id, parent span id, flags), tracestate and baggage.",
  body,
);
