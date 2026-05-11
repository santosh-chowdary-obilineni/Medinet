import { createFileRoute } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import { Mic, Plus, Snowflake, AlertTriangle } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CommandHeader } from "@/components/app-sidebar";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { kpiHospital, demandForecast, inventory } from "@/lib/mock-data";

export const Route = createFileRoute("/app/hospital")({
  head: () => ({ meta: [{ title: "Hospital Dashboard — MedNet AI+" }] }),
  component: HospitalDash,
});

const riskTone: Record<string, string> = {
  low: "border-success/40 text-success",
  medium: "border-warning/40 text-warning",
  high: "border-destructive/40 text-destructive",
};

function HospitalDash() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CommandHeader title="Civil Hospital, Jaipur" subtitle="Tier 2 · 412 beds · Network ID HOS-2041" />
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Mic className="mr-1.5 h-3.5 w-3.5" /> Voice Entry</Button>
          <Button size="sm" onClick={() => navigate({ to: "/app/transfers" })}><Plus className="mr-1.5 h-3.5 w-3.5" /> New Transfer</Button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {kpiHospital.map((k, i) => <KpiCard key={k.label} {...k} trend={k.trend as any} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">14-Day Demand Forecast — Insulin Glargine</CardTitle>
                <p className="text-xs text-muted-foreground">Prophet ensemble · 95% confidence band</p>
              </div>
              <Badge variant="outline">Model: Prophet v3.2</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demandForecast}>
                <defs>
                  <linearGradient id="band" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Area dataKey="upper" stroke="none" fill="url(#band)" />
                <Area dataKey="lower" stroke="none" fill="var(--color-background)" />
                <Line dataKey="actual" stroke="var(--color-success)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line dataKey="forecast" stroke="var(--color-primary)" strokeWidth={2.5} strokeDasharray="4 4" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-warning" /> AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3">
              <div className="text-xs font-semibold text-destructive">Critical: Amoxicillin 250mg</div>
              <p className="mt-1 text-xs text-muted-foreground">Stockout in 2.4 days. Suggested transfer from <b>Apollo Chennai</b> (200u available).</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 text-xs" onClick={() => navigate({ to: "/app/transfers" })}>Initiate Transfer</Button>
            </div>
            <div className="rounded-lg border border-warning/30 bg-warning/5 p-3">
              <div className="text-xs font-semibold text-warning">High: 63 batches expiring &lt;30d</div>
              <p className="mt-1 text-xs text-muted-foreground">Worth ₹4.2L. Redistribute to rural CHCs to prevent waste.</p>
              <Button size="sm" variant="outline" className="mt-2 h-7 text-xs" onClick={() => navigate({ to: "/app/transfers" })}>Run Redistribution</Button>
            </div>
            <div className="rounded-lg border border-info/30 bg-info/5 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-info"><Snowflake className="h-3.5 w-3.5" /> Cold-chain alert</div>
              <p className="mt-1 text-xs text-muted-foreground">Freezer 3 spent 18 min above 8°C. AI predicts 12% potency loss.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Live Inventory</CardTitle>
            <p className="text-xs text-muted-foreground">Real-time across 4 storage zones</p>
          </div>
          <Badge variant="outline">{inventory.length} active SKUs</Badge>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>AI Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((row) => (
                <TableRow key={row.batch}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{row.batch}</TableCell>
                  <TableCell className="text-right font-mono">{row.qty.toLocaleString()}</TableCell>
                  <TableCell className="text-xs">{row.expiry}</TableCell>
                  <TableCell className="text-xs">{row.supplier}</TableCell>
                  <TableCell><Badge variant="outline" className={riskTone[row.risk]}>{row.risk.toUpperCase()}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
