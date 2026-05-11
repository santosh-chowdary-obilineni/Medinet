import { createFileRoute } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bell, Camera, Pill, MapPin, MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { CommandHeader } from "@/components/app-sidebar";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { kpiUser, reminders } from "@/lib/mock-data";

export const Route = createFileRoute("/app/user")({
  head: () => ({ meta: [{ title: "Patient Dashboard — MedNet AI+" }] }),
  component: UserDash,
});

function UserDash() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CommandHeader title="Welcome back, Anjali" subtitle="Your care plan is on track. 92% adherence this week." />
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Camera className="mr-1.5 h-3.5 w-3.5" /> Scan Prescription</Button>
          <Button size="sm" onClick={() => navigate({ to: "/app/chatbot" })}><MessageSquare className="mr-1.5 h-3.5 w-3.5" /> AI Assistant</Button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {kpiUser.map((k, i) => <KpiCard key={k.label} {...k} trend={k.trend as any} index={i} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Today's Schedule</CardTitle>
              <p className="text-xs text-muted-foreground">4 doses · 2 taken</p>
            </div>
            <Badge variant="outline" className="border-success/40 text-success">On Track</Badge>
          </CardHeader>
          <CardContent className="space-y-2">
            {reminders.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${r.status === "taken" ? "bg-success/15 text-success" : "bg-primary/15 text-primary"}`}>
                  {r.status === "taken" ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{r.time}</span>
                    <span className="text-sm font-medium">{r.medicine}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{r.instruction}</p>
                </div>
                {r.status === "upcoming" && <Button size="sm" variant="ghost">Mark Taken</Button>}
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Refill Predictions</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "Metformin 850mg", days: 3, pct: 22 },
                { name: "Atorvastatin 10mg", days: 11, pct: 58 },
                { name: "Amlodipine 5mg", days: 18, pct: 78 },
              ].map((m) => (
                <div key={m.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium">{m.name}</span>
                    <span className="text-muted-foreground">{m.days}d left</span>
                  </div>
                  <Progress value={m.pct} className="h-1.5" />
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full"><MapPin className="mr-1.5 h-3.5 w-3.5" /> Find Nearby Pharmacy</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Health Alerts</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="rounded-lg border border-warning/30 bg-warning/5 p-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-warning">
                  <Pill className="h-3.5 w-3.5" /> Dengue alert in your area
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Avoid stagnant water · Use mosquito repellent.</p>
              </div>
              <div className="rounded-lg border border-info/30 bg-info/5 p-3">
                <div className="text-xs font-semibold text-info">Refill reminder</div>
                <p className="mt-1 text-xs text-muted-foreground">Metformin runs out in 3 days. Auto-order ready.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
