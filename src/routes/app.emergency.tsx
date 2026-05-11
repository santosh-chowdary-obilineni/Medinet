import { createFileRoute } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Siren, AlertTriangle, MapPin, Clock, Zap, Send, Phone } from "lucide-react";
import { CommandHeader } from "@/components/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { emergencies } from "@/lib/mock-data";

export const Route = createFileRoute("/app/emergency")({
  head: () => ({ meta: [{ title: "Emergency Monitoring — MedNet AI+" }] }),
  component: Emergency,
});

const sevTone: Record<string, string> = {
  CRITICAL: "bg-destructive text-destructive-foreground",
  HIGH: "bg-warning text-warning-foreground",
  MEDIUM: "bg-info text-info-foreground",
};
const statusTone: Record<string, string> = {
  ROUTING: "border-destructive/40 text-destructive animate-pulse",
  DISPATCHED: "border-info/40 text-info",
  MATCHED: "border-warning/40 text-warning",
  RESOLVED: "border-success/40 text-success",
};

function Emergency() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <CommandHeader title="Emergency Monitoring Center" subtitle="National-scale critical medicine alerts · live dispatch · <60s response" />
        <Button variant="destructive" size="sm"><Siren className="mr-1.5 h-3.5 w-3.5" /> Raise Alert</Button>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        {[
          { l: "Active Critical", v: 2, t: "text-destructive", pulse: true },
          { l: "In Routing", v: 4, t: "text-primary" },
          { l: "Resolved (24h)", v: 18, t: "text-success" },
          { l: "Avg Response", v: "47s", t: "text-info" },
        ].map((s) => (
          <Card key={s.l} className="p-4 relative overflow-hidden group hover:border-primary/30 transition-colors">
            {s.pulse && <div className="absolute inset-0 bg-destructive/10 group-hover:bg-destructive/15 animate-pulse transition-colors" />}
            <div className="relative">
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground group-hover:text-muted-foreground/80">{s.l}</div>
              <div className={`mt-2 font-display text-3xl font-bold ${s.t}`}>{s.v}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="border-destructive/30 bg-gradient-to-r from-destructive/5 to-destructive/2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2"><Zap className="h-4 w-4 text-destructive" /> Active Emergencies</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Real-time dispatch system · Auto-matching based on proximity & stock</p>
            </div>
            <Badge variant="outline" className="gap-1.5"><span className="h-2 w-2 rounded-full bg-destructive animate-pulse" /> Live</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {emergencies.map((e, i) => (
            <motion.div 
              key={e.id} 
              initial={{ opacity: 0, x: -15 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl border-2 p-4 transition-all duration-300 ${
                e.severity === "CRITICAL" 
                  ? "border-destructive/50 bg-destructive/5 hover:bg-destructive/10 hover:border-destructive/70 hover:shadow-lg hover:shadow-destructive/20" 
                  : "border-warning/30 bg-warning/5 hover:bg-warning/10 hover:border-warning/50"
              }`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                {/* Left section: Icon and details */}
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-bold text-sm ${
                    e.severity === "CRITICAL" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-muted-foreground">{e.id}</span>
                      <Badge className={`${sevTone[e.severity]} text-[10px]`}>{e.severity}</Badge>
                      <Badge variant="outline" className={`${statusTone[e.status]} text-[10px]`}>{e.status}</Badge>
                    </div>
                    <div className="mt-2 font-display text-lg font-bold">{e.medicine}</div>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 shrink-0" /> 
                        <span>{e.hospital || e.region}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 shrink-0" /> 
                        <span>Reported {e.reportedAt}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right section: Actions */}
                <div className="flex flex-col gap-2 shrink-0">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => navigate({ to: "/app/heatmap" })}
                    className="gap-1.5 whitespace-nowrap hover:border-primary/50 hover:text-primary"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    View Map
                  </Button>
                  <Button 
                    size="sm" 
                    className="gap-1.5 whitespace-nowrap bg-destructive hover:bg-destructive/90"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Dispatch
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="gap-1.5 whitespace-nowrap h-8 px-2"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Contact
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Emergency Response Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-sm">Recent Dispatches (7d)</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-xs">
            <div className="flex justify-between"><span>Dispatched</span><span className="font-semibold">47</span></div>
            <div className="flex justify-between"><span>Resolved on time</span><span className="font-semibold text-success">45 (95.7%)</span></div>
            <div className="flex justify-between"><span>Avg dispatch time</span><span className="font-semibold">52s</span></div>
            <div className="flex justify-between"><span>Critical success rate</span><span className="font-semibold text-success">98.2%</span></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-sm">Geographic Coverage</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-xs">
            <div className="flex justify-between"><span>Hospitals in network</span><span className="font-semibold">8,847</span></div>
            <div className="flex justify-between"><span>Avg coverage radius</span><span className="font-semibold">12.4 km</span></div>
            <div className="flex justify-between"><span>Critical shortage regions</span><span className="font-semibold text-warning">31</span></div>
            <div className="flex justify-between"><span>24h coverage uptime</span><span className="font-semibold text-success">99.8%</span></div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
