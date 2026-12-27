// Every signal, every language: which SDK supports which signal.

import { box, boxWidth, INK, svg, text } from "./kit/diagram.ts";

const signals: [string, string][] = [
  ["Traces", ""],
  ["Metrics", ""],
  ["Logs", ""],
  ["Trace", "propagation"],
  ["Baggage", ""],
  ["Distributed", "logging"],
  ["Profiles", ""],
  ["MCAP", ""],
];
const languages: [string, boolean][] = [
  ["Go", true],
  ["Rust", true],
  ["Python", true],
  ["C++", false],
  ["TypeScript", true],
];

const labelW = boxWidth("TypeScript") + 10;
const cellW = 112;
const cellGap = 8;
const rowH = 46;
const head = 56;
const x0 = 20 + labelW + 12;
const colX = (i: number) => x0 + i * (cellW + cellGap);

let body = "";
signals.forEach(([a, b], i) => {
  const cx = colX(i) + cellW / 2;
  body += b ? text(cx, 26, a, "label") + text(cx, 42, b, "label") : text(cx, 34, a, "label");
});
languages.forEach(([lang, profiles], r) => {
  const y = head + r * rowH;
  body += box(20, y, labelW, INK, lang, "", 36);
  signals.forEach(([a], i) => {
    if (a === "Profiles" && !profiles) return;
    body += box(colX(i), y, cellW, INK, "yes", "", 36);
  });
});

export default svg(
  colX(signals.length - 1) + cellW + 20,
  head + languages.length * rowH + 4,
  "Go, Rust, Python and TypeScript support all eight signals; C++ supports seven, every one except profiles: traces, metrics, logs, trace propagation, baggage, distributed logging, profiles and MCAP.",
  body,
);
