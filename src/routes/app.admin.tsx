import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, Globe2, Server, ShieldCheck } from "lucide-react";
import { CommandHeader } from "@/components/app-sidebar";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { kpiAdmin, diseaseTrend, wasteTrend } from "@/lib/mock-data";

export const Route = createFileRoute("/app/admin")({
  head: () => ({ meta: [{ title: "Admin Command Center — MedNet AI+" }] }),
  component: AdminDash,
});

function AdminDash() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CommandHeader title="National Command Center" subtitle="Ministry of Health & Family Welfare · Live operational view" />
        <Badge variant="outline" className="border-success/40 text-success gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" /> Tier-1 Secure Session
        </Badge>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {kpiAdmin.map((k, i) => <KpiCard key={k.label} {...k} trend={k.trend as any} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">National Disease Trend (30d)</CardTitle>
            <p className="text-xs text-muted-foreground">Composite signals from prescription, lab and emergency data</p>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={diseaseTrend}>
                <defs>
                  {["Dengue","Influenza","Malaria"].map((k, i) => (
                    <linearGradient key={k} id={`g${i}`} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={`var(--color-chart-${i+1})`} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={`var(--color-chart-${i+1})`} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="Dengue" stroke="var(--color-chart-1)" fill="url(#g0)" strokeWidth={2} />
                <Area type="monotone" dataKey="Influenza" stroke="var(--color-chart-2)" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="Malaria" stroke="var(--color-chart-3)" fill="url(#g2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Server className="h-4 w-4 text-primary" /> System Telemetry</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              { l: "API Gateway", v: "p95 124ms", ok: true },
              { l: "MySQL Primary", v: "342 q/s", ok: true },
              { l: "Redis Streams", v: "1.2k msg/s", ok: true },
              { l: "AI Inference (LLM)", v: "p95 1.8s", ok: true },
              { l: "Forecast Worker", v: "queue 312", ok: false },
              { l: "OCR Worker", v: "queue 4", ok: true },
            ].map((s) => (
              <div key={s.l} className="flex items-center justify-between border-b border-border pb-2 last:border-0">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${s.ok ? "bg-success" : "bg-warning"} ${s.ok ? "" : "animate-pulse"}`} />
                  <span>{s.l}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{s.v}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Waste Prevented vs Saved (₹ Lakhs)</CardTitle>
            <p className="text-xs text-muted-foreground">12-month rolling impact</p>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={wasteTrend}>
                <defs>
                  <linearGradient id="ws" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-success)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-success)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="wt" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-destructive)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-destructive)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="waste" stroke="var(--color-destructive)" fill="url(#wt)" strokeWidth={2} />
                <Area type="monotone" dataKey="saved" stroke="var(--color-success)" fill="url(#ws)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Globe2 className="h-4 w-4 text-primary" /> Region Health Index</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {[
              { r: "South", i: 92, t: "success" },
              { r: "West", i: 84, t: "success" },
              { r: "Central", i: 71, t: "warning" },
              { r: "North", i: 64, t: "warning" },
              { r: "East", i: 52, t: "destructive" },
              { r: "North-East", i: 48, t: "destructive" },
            ].map((r) => (
              <div key={r.r}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium">{r.r}</span>
                  <span className={`font-mono text-${r.t}`}>{r.i}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full bg-${r.t}`} style={{ width: `${r.i}%` }} />
                </div>
              </div>
            ))}
            <div className="pt-2 text-xs text-muted-foreground flex items-center gap-1.5"><Activity className="h-3 w-3" /> AI-weighted composite</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
