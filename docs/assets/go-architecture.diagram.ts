// telemetry-go: the SDK components and the backends they reach.

import { svg } from "./kit/diagram.ts";
import { graph } from "./layout.ts";

const g = graph({
  items: [
    { id: "App", name: "Your Application", col: 0, row: 2 },
    { id: "SDK", name: "Telemetry SDK", col: 1, row: 2 },
    { id: "Logger", name: "Logger", col: 2, row: 0 },
    { id: "Metrics", name: "Metrics", col: 2, row: 1 },
    { id: "Tracer", name: "Tracer", col: 2, row: 2 },
    { id: "Profiler", name: "Profiler", col: 2, row: 3 },
    { id: "MCAP", name: "MCAP Writer", col: 2, row: 4 },
    { id: "OTLP", name: "OTLP Collector", col: 3, row: 1 },
    { id: "Loki", name: "Loki", col: 4, row: 0 },
    { id: "Prom", name: "Prometheus", col: 4, row: 1 },
    { id: "Tempo", name: "Tempo", col: 4, row: 2 },
    { id: "Pyro", name: "Pyroscope", col: 4, row: 3 },
    { id: "Fox", name: "Foxglove Studio", col: 4, row: 4 },
  ],
  edges: [
    ["App", "SDK"],
    ["SDK", "Logger"], ["SDK", "Metrics"], ["SDK", "Tracer"], ["SDK", "Profiler"], ["SDK", "MCAP"],
    ["Logger", "OTLP"], ["Metrics", "OTLP"], ["Tracer", "OTLP"], ["Profiler", "Pyro"], ["MCAP", "Fox"],
    ["OTLP", "Loki"], ["OTLP", "Prom"], ["OTLP", "Tempo"],
  ],
  colMin: [0, 0, 196],
  zones: [
    { from: 2, to: 2, top: 0, bottom: 4, label: "Telemetry components" },
    { from: 3, to: 4, top: 0, bottom: 4, label: "Backends" },
  ],
});

export default svg(
  g.width,
  g.height,
  "The application uses the Telemetry SDK, whose logger, metrics and tracer send to the OTLP collector and on to Loki, Prometheus and Tempo, whose profiler sends to Pyroscope, and whose MCAP writer feeds Foxglove Studio.",
  g.body,
);
