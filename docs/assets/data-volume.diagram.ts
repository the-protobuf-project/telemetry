// docker: the directories under /data.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "D", name: "/data", col: 0, row: 2 },
    { id: "L", name: "loki/", col: 1, row: 0 },
    { id: "T", name: "tempo/", col: 1, row: 1 },
    { id: "P", name: "prometheus/", col: 1, row: 2 },
    { id: "G", name: "grafana/", col: 1, row: 3 },
    { id: "A", name: "alertmanager/", col: 1, row: 4 },
  ],
  edges: [["D", "L"], ["D", "T"], ["D", "P"], ["D", "G"], ["D", "A"]],
  top: 36,
});

export default svg(
  g.width,
  g.height,
  "Everything persistent lives under /data, in one directory each for loki, tempo, prometheus, grafana and alertmanager.",
  g.body,
);
