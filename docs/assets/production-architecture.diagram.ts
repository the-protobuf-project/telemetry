// telemetry-core production deployment: Envoy fronts the collector and Grafana inside the Docker network.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "Apps", name: "Your Applications", col: 0, row: 3.25 },
    { id: "OEP", name: "otel.yourdomain.com:443", note: "OTLP ingestion + auth", col: 1, row: 2.5 },
    { id: "GEP", name: "telemetry.yourdomain.com:443", note: "Grafana dashboard", col: 1, row: 4 },
    { id: "Envoy", name: "Envoy Proxy", note: "TLS termination, routing, auth", col: 2, row: 3.25 },
    { id: "OTEL", name: "OTEL Collector", note: "Bearer Token Auth", col: 3, row: 1.5 },
    { id: "Loki", name: "Loki", note: "Logs", col: 4, row: 0 },
    { id: "Tempo", name: "Tempo", note: "Traces", col: 4, row: 1 },
    { id: "Prom", name: "Prometheus", note: "Metrics", col: 4, row: 2 },
    { id: "Pyro", name: "Pyroscope", note: "Profiles", col: 4, row: 3 },
    { id: "Graf", name: "Grafana", note: "Username/Password", col: 5, row: 5.4 },
  ],
  edges: [
    ["Apps", "OEP", "OTLP (traces, logs, metrics)", { labelX: 300, labelY: 278 }],
    ["OEP", "Envoy"], ["GEP", "Envoy"],
    ["Envoy", "OTEL"], ["Envoy", "Graf"],
    ["OTEL", "Loki"], ["OTEL", "Tempo"], ["OTEL", "Prom"], ["OTEL", "Pyro"],
    ["Loki", "Graf"], ["Tempo", "Graf"], ["Prom", "Graf"], ["Pyro", "Graf"],
  ],
  top: 112,
  gaps: [230],
  colMin: [0, 0, 0, 0, 0, 170],
  zones: [
    { from: 1, to: 1, top: 2.5, bottom: 4, label: "External access" },
    { from: 3, to: 5, top: 0, bottom: 5.4, label: "Docker network", lift: 36 },
    { from: 4, to: 4, top: 0, bottom: 3, label: "Storage backends" },
  ],
});

export default svg(
  g.width,
  g.height,
  "Applications send OTLP to otel.yourdomain.com, and browsers reach Grafana at telemetry.yourdomain.com; both go through Envoy, which passes OTLP to the OTEL Collector (bearer token) and dashboards to Grafana (username and password); the collector writes Loki, Tempo, Prometheus and Pyroscope, and Grafana reads them.",
  g.body,
);
