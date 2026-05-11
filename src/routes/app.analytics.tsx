import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Line, LineChart, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CommandHeader } from "@/components/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { wasteTrend, demandForecast } from "@/lib/mock-data";

export const Route = createFileRoute("/app/analytics")({
  head: () => ({ meta: [{ title: "Analytics — MedNet AI+" }] }),
  component: Analytics,
});

const adherence = [{ name: "Adherence", value: 92, fill: "var(--color-primary)" }];
const topMeds = [
  { m: "Paracetamol", v: 12400 }, { m: "Amoxicillin", v: 8900 }, { m: "Metformin", v: 7600 },
  { m: "Atorvastatin", v: 5400 }, { m: "Insulin", v: 4200 }, { m: "ORS", v: 3800 },
];

function Analytics() {
  return (
    <div className="space-y-6">
      <CommandHeader title="Analytics" subtitle="Cross-domain operational, clinical and supply intelligence" />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-base">Network Adherence</CardTitle></CardHeader>
          <CardContent className="h-[260px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={adherence} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "var(--color-muted)" }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="font-display text-4xl font-bold">92%</div>
              <div className="text-xs text-muted-foreground">Patient adherence</div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Top Dispensed Medicines (90d)</CardTitle>
              <Badge variant="outline">National</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topMeds} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis type="number" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis dataKey="m" type="category" stroke="var(--color-muted-foreground)" fontSize={11} width={90} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="v" fill="var(--color-primary)" radius={[0,6,6,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Waste vs Recovery (₹ Lakhs)</CardTitle>
            <p className="text-xs text-muted-foreground">Year-over-year operational improvement</p>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="waste" fill="var(--color-destructive)" radius={[4,4,0,0]} />
                <Bar dataKey="saved" fill="var(--color-success)" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Forecast Confidence Drift</CardTitle>
            <p className="text-xs text-muted-foreground">14-day rolling AI accuracy</p>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={demandForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Line dataKey="forecast" stroke="var(--color-primary)" strokeWidth={2.5} dot={false} />
                <Line dataKey="upper" stroke="var(--color-chart-2)" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
                <Line dataKey="lower" stroke="var(--color-chart-3)" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
