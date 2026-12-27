// One checkout request crossing five services, all in the trace abc123.

import { box, boxWidth, INK, line, svg, text, zone } from "./kit/diagram.ts";

const names = ["Client", "API Gateway", "Auth Service", "Order Service", "Payment Service", "Database"];
const laneW = Math.max(...names.map((n) => boxWidth(n)));
const pitch = laneW + 40;
const cx = (i: number) => 20 + laneW / 2 + i * pitch;
const idx = (n: string) => names.indexOf(n);

type Step = { from: string; to: string; label: string; back?: boolean; note?: string[] };
const steps: Step[] = [
  { from: "Client", to: "API Gateway", label: "POST /checkout", note: ["trace_id: abc123", "span: gateway"] },
  { from: "API Gateway", to: "Auth Service", label: "Validate Token", note: ["trace_id: abc123", "span: auth"] },
  { from: "Auth Service", to: "API Gateway", label: "Token Valid", back: true },
  { from: "API Gateway", to: "Order Service", label: "Create Order", note: ["trace_id: abc123", "span: create_order"] },
  { from: "Order Service", to: "Payment Service", label: "Process Payment", note: ["trace_id: abc123", "span: payment"] },
  { from: "Payment Service", to: "Database", label: "Save Transaction" },
  { from: "Database", to: "Payment Service", label: "Success", back: true },
  { from: "Payment Service", to: "Order Service", label: "Payment OK", back: true },
  { from: "Order Service", to: "Database", label: "Save Order" },
  { from: "Database", to: "Order Service", label: "Success", back: true },
  { from: "Order Service", to: "API Gateway", label: "Order Created", back: true },
  { from: "API Gateway", to: "Client", label: "200 OK", back: true },
];

const top = 70;
const rowH = 64;
const first = top + 56 + 34;
const height = first + steps.length * rowH + 10;
const width = cx(names.length - 1) + laneW / 2 + 20;

let body = names.map((_, i) => zone(cx(i) - laneW / 2, top + 56, laneW, height - top - 56 - 10)).join("");
body += names.map((n, i) => box(cx(i) - laneW / 2, top - 20, laneW, INK, n)).join("");
steps.forEach((s, k) => {
  const y = first + k * rowH;
  const a = cx(idx(s.from));
  const b = cx(idx(s.to));
  const dir = b > a ? 1 : -1;
  body += line(a + dir * 4, y, b - dir * 4, y, s.label, { dash: s.back, labelX: (a + b) / 2, labelY: y - 8 });
  if (s.note) s.note.forEach((t, j) => (body += text(b, y + 18 + j * 14, t, "label")));
});

export default svg(
  width,
  height,
  "A POST /checkout from the client passes through the API gateway, the auth service, the order service and the payment service to the database, and every span carries the same trace_id, abc123.",
  body,
);
