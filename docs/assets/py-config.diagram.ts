// telemetry-py: configuration sources in priority order.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "A", name: "Defaults", col: 0, row: 0 },
    { id: "B", name: "telemetry.toml", col: 1, row: 0 },
    { id: "C", name: ".env / TELEMETRY_*", col: 2, row: 0 },
    { id: "D", name: "Builder methods", col: 3, row: 0 },
  ],
  edges: [["A", "B"], ["B", "C"], ["C", "D"]],
  top: 36,
});

export default svg(
  g.width,
  g.height,
  "Python configuration is loaded in priority order, lowest to highest: defaults, telemetry.toml, .env or TELEMETRY_* variables, then builder methods.",
  g.body,
);
