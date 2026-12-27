// The stack's health check: ordered probes, three metrics, Pushgateway,
// Prometheus, the live series and Grafana.

import { box, boxWidth, INK, line, svg, text } from "./kit/diagram.ts";

type Cell = [name: string, note: string];
const hc: Cell = ["/health_check.sh", "opentelemetry-stack"];
const order: Cell = ["Check order", "grafana -> otelcol -> loki -> tempo ->"];
const orderLine2 = "prometheus -> alertmanager -> envoy";
const ms: Cell[] = [
  ["thirdparty_opentelemetry_*_ready", ""],
  ["thirdparty_opentelemetry_stack_ready", ""],
  ["thirdparty_service_ready", "{service='opentelemetry',robot_id,fleet_id,region}"],
];
const pg: Cell = ["Pushgateway", ""];
const pm: Cell = ["Prometheus", "scrape + keep-list filtering"];
const live: Cell = ["thirdparty_opentelemetry_stack_ready_live", "thirdparty_service_ready_live"];
const g: Cell = ["Grafana", "dashboards and API queries"];

const gap = 50;
const wHc = boxWidth(...hc);
const wOrder = Math.max(boxWidth(...order), boxWidth("", orderLine2));
const wMs = Math.max(...ms.map((c) => boxWidth(...c)));
const wRight = boxWidth(...live);
const xHc = 24;
const xOrder = xHc + wHc + gap;
const xMs = xOrder + wOrder + gap;
const xRight = xMs + wMs + gap;
const cxRight = xRight + wRight / 2;
const mid = 124;
const rows = [mid - 85, mid, mid + 85];
const at = (c: Cell, cy: number) => box(cxRight - boxWidth(...c) / 2, cy - 28, boxWidth(...c), INK, ...c);
const yPm = mid + 100;
const yLive = yPm + 90;
const yG = yLive + 90;

export default svg(
  xRight + wRight + 40,
  yG + 28 + 24,
  "The stack's health script checks grafana, otelcol, loki, tempo, prometheus, alertmanager and envoy in that order and writes three metrics; they go to the Pushgateway, Prometheus scrapes and keep-list filters them into two live series, and Grafana reads those.",
  box(xHc, mid - 28, wHc, INK, ...hc) +
    line(xHc + wHc, mid, xOrder - 2, mid) +
    box(xOrder, mid - 38, wOrder, INK, ...order, 76) +
    text(xOrder + 40, mid + 30, orderLine2, "note", "start") +
    ms
      .map(
        (c, i) =>
          line(xOrder + wOrder, mid, xMs - 2, rows[i]) +
          box(xMs, rows[i] - 28, wMs, INK, ...c) +
          line(xMs + wMs, rows[i], cxRight - boxWidth(...pg) / 2 - 2, mid),
      )
      .join("") +
    at(pg, mid) +
    line(cxRight, mid + 28, cxRight, yPm - 30) +
    at(pm, yPm) +
    line(cxRight, yPm + 28, cxRight, yLive - 30) +
    at(live, yLive) +
    line(cxRight, yLive + 28, cxRight, yG - 30) +
    at(g, yG),
);
