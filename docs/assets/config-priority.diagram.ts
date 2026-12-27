// Configuration override priority, lowest to highest.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "D", name: "1. Defaults", note: "lowest priority", col: 0, row: 0 },
    { id: "C", name: "2. Config File", note: "telemetry.toml / telemetry.yaml / telemetry.json", col: 1, row: 0 },
    { id: "E", name: "3. Environment Variables", note: "TELEMETRY_*", col: 2, row: 0 },
    { id: "B", name: "4. Code-based", note: "builder methods - highest priority", col: 3, row: 0 },
  ],
  edges: [["D", "C"], ["C", "E"], ["E", "B"]],
  top: 36,
});

export default svg(
  g.width,
  g.height,
  "Configuration is overridden in four steps, lowest to highest: defaults, then the config file, then TELEMETRY_* environment variables, then builder methods in code.",
  g.body,
);
