// The telemetry architecture: an application, the SDK, its four signals, the live OTLP pipeline to Grafana and the offline MCAP path to Foxglove.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "App", name: "Your Application", col: 0, row: 1.5 },
    { id: "SDK", name: "Telemetry SDK", col: 1, row: 1.5 },
    { id: "Logs", name: "Logs", col: 2, row: 0 },
    { id: "Metrics", name: "Metrics", col: 2, row: 1 },
    { id: "Traces", name: "Traces", col: 2, row: 2 },
    { id: "Profiles", name: "Profiles", col: 2, row: 3 },
    { id: "OTLP", name: "OTLP Collector", col: 3, row: 1 },
    { id: "MCAP", name: "MCAP File", col: 3, row: 4.4 },
    { id: "Loki", name: "Loki", col: 4, row: 0 },
    { id: "Prom", name: "Prometheus", col: 4, row: 1 },
    { id: "Tempo", name: "Tempo", col: 4, row: 2 },
    { id: "Pyro", name: "Pyroscope", col: 4, row: 3 },
    { id: "Fox", name: "Foxglove Studio", col: 4, row: 4.4 },
    { id: "Graf", name: "Grafana Dashboards", col: 5, row: 1.5 },
  ],
  edges: [
    ["App", "SDK"],
    ["SDK", "Logs"], ["SDK", "Metrics"], ["SDK", "Traces"], ["SDK", "Profiles"],
    ["Logs", "OTLP"], ["Metrics", "OTLP"], ["Traces", "OTLP"], ["Profiles", "Pyro"],
    ["OTLP", "Loki"], ["OTLP", "Prom"], ["OTLP", "Tempo"],
    ["Loki", "Graf"], ["Prom", "Graf"], ["Tempo", "Graf"], ["Pyro", "Graf"],
    ["Logs", "MCAP"], ["Metrics", "MCAP"], ["Traces", "MCAP"],
    ["MCAP", "Fox"],
  ],
  colMin: [0, 0, 172],
  zones: [
    { from: 2, to: 2, top: 0, bottom: 3, label: "Telemetry signals" },
    { from: 3, to: 4, top: 0, bottom: 3, label: "Live pipeline (OTLP)" },
    { from: 3, to: 4, top: 4.4, bottom: 4.4, label: "Offline analysis" },
  ],
});

export default svg(
  g.width,
  g.height,
  "The application sends logs, metrics, traces and profiles through the Telemetry SDK: logs, metrics and traces go through the OTLP collector to Loki, Prometheus and Tempo, profiles go to Pyroscope, all four reach Grafana, and logs, metrics and traces are also written to an MCAP file that Foxglove Studio opens.",
  g.body,
);
