import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CommandHeader } from "@/components/app-sidebar";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { kpiPharma } from "@/lib/mock-data";

export const Route = createFileRoute("/app/pharma")({
  head: () => ({ meta: [{ title: "Pharma Dashboard — MedNet AI+" }] }),
  component: PharmaDash,
});

const production = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m, i) => ({
  m, planned: 80 + i * 4 + Math.round(Math.random() * 10),
  actual: 78 + i * 4 + Math.round(Math.random() * 12),
  forecast: 85 + i * 4,
}));

const distribution = [
  { name: "Tier-1 Hospitals", value: 42, color: "var(--color-chart-1)" },
  { name: "Tier-2 Hospitals", value: 31, color: "var(--color-chart-2)" },
  { name: "Rural CHCs", value: 18, color: "var(--color-chart-3)" },
  { name: "Pharmacies", value: 9, color: "var(--color-chart-5)" },
];

function PharmaDash() {
  return (
    <div className="space-y-6">
      <CommandHeader title="Cipla Pharmaceuticals" subtitle="Manufacturer · License L-MFG-9821 · 412 hospitals served" />

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {kpiPharma.map((k, i) => <KpiCard key={k.label} {...k} trend={k.trend as any} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Production vs Forecast (k units)</CardTitle>
                <p className="text-xs text-muted-foreground">LSTM-driven 12-month plan</p>
              </div>
              <Badge variant="outline" className="border-success/40 text-success">+8.2% YoY</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={production}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="m" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="planned" fill="var(--color-muted-foreground)" radius={[4,4,0,0]} />
                <Bar dataKey="actual" fill="var(--color-primary)" radius={[4,4,0,0]} />
                <Bar dataKey="forecast" fill="var(--color-chart-3)" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Distribution Mix</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distribution} dataKey="value" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {distribution.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Counterfeit Detection Queue</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {[
              { id: "CF-441", med: "Azithromycin 500", score: 0.94, src: "Hospital report" },
              { id: "CF-440", med: "Insulin Pen", score: 0.81, src: "Barcode mismatch" },
              { id: "CF-439", med: "Paracetamol 500", score: 0.62, src: "Image AI" },
            ].map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3">
                <div>
                  <div className="text-sm font-medium">{c.med} <span className="ml-1 font-mono text-xs text-muted-foreground">{c.id}</span></div>
                  <div className="text-xs text-muted-foreground">{c.src}</div>
                </div>
                <Badge className={c.score > 0.85 ? "bg-destructive text-destructive-foreground" : "bg-warning text-warning-foreground"}>
                  {(c.score * 100).toFixed(0)}% risk
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Top Demand Surge Regions</CardTitle></CardHeader>
          <CardContent className="space-y-2.5">
            {[
              { r: "Bihar", surge: "+38%", med: "Dengue NS1 Kits" },
              { r: "West Bengal", surge: "+24%", med: "Platelet Concentrate" },
              { r: "Maharashtra", surge: "+18%", med: "Salbutamol Inhaler" },
              { r: "Uttar Pradesh", surge: "+15%", med: "ORS Sachet" },
            ].map((r) => (
              <div key={r.r} className="flex items-center justify-between border-b border-border pb-2 last:border-0">
                <div>
                  <div className="text-sm font-medium">{r.r}</div>
                  <div className="text-xs text-muted-foreground">{r.med}</div>
                </div>
                <span className="font-mono text-sm font-semibold text-success">{r.surge}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
