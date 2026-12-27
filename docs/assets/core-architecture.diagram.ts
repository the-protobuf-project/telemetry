// telemetry-core: the SDK sends OTLP to the collector, which feeds four storage backends read by Grafana.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "App", name: "Application", note: "with Telemetry SDK", col: 0, row: 1.5 },
    { id: "OTLP", name: "OpenTelemetry Collector", note: ":4317 gRPC / :4318 HTTP", col: 1, row: 1.5 },
    { id: "Loki", name: "Loki", note: "Logs :3100", col: 2, row: 0 },
    { id: "Tempo", name: "Tempo", note: "Traces :3200", col: 2, row: 1 },
    { id: "Prom", name: "Prometheus", note: "Metrics :9090", col: 2, row: 2 },
    { id: "Pyro", name: "Pyroscope", note: "Profiles :4040", col: 2, row: 3 },
    { id: "Graf", name: "Grafana", note: "Visualization :3000", col: 3, row: 1.5 },
  ],
  edges: [
    ["App", "OTLP"],
    ["OTLP", "Loki"], ["OTLP", "Tempo"], ["OTLP", "Prom"], ["OTLP", "Pyro"],
    ["Loki", "Graf"], ["Tempo", "Graf"], ["Prom", "Graf"], ["Pyro", "Graf"],
  ],
  zones: [{ from: 2, to: 2, top: 0, bottom: 3, label: "Storage backends" }],
});

export default svg(
  g.width,
  g.height,
  "An application with the Telemetry SDK sends OTLP to the OpenTelemetry Collector, which writes logs to Loki, traces to Tempo, metrics to Prometheus and profiles to Pyroscope; Grafana reads all four.",
  g.body,
);
