import { createFileRoute } from "@tanstack/react-router";
import { CommandHeader } from "@/components/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { heatmapRegions, transfers } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { MapPin, AlertTriangle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/heatmap")({
  head: () => ({ meta: [{ title: "Geo Heatmap — MedNet AI+" }] }),
  component: Heatmap,
});

function tone(v: number) {
  if (v >= 80) return "bg-destructive/80";
  if (v >= 65) return "bg-warning/80";
  if (v >= 50) return "bg-primary/70";
  return "bg-success/70";
}

function Heatmap() {
  const activeTransfers = transfers.filter(t => t.status === "DISPATCHED");

  return (
    <div className="space-y-6">
      <CommandHeader title="National Geo-AI Heatmap" subtitle="Demand · shortage · disease intelligence · live transfer routes" />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base">Regional Demand Index & Transfer Routes</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Click regions for details • Lines show active medicine redistribution</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-success/70" /> Low</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-primary/70" /> Med</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-warning/80" /> High</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-destructive/80" /> Critical</span>
            </div>
          </CardHeader>
          <CardContent>
            {/* Stylized hex-grid heatmap with route visualization */}
            <div className="relative">
              {/* SVG for route lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="rgba(59, 130, 246, 0.5)" />
                  </marker>
                </defs>
                {/* Draw sample routes between regions */}
                {activeTransfers.slice(0, 3).map((t, i) => {
                  const fromRegion = heatmapRegions.find(r => r.region.includes(t.from.split(" ")[0]));
                  const toRegion = heatmapRegions.find(r => r.region.includes(t.to.split(" ")[0]));
                  if (!fromRegion || !toRegion) return null;
                  
                  return (
                    <line
                      key={i}
                      x1={`${(fromRegion.lng + 180) * 0.278}%`}
                      y1={`${(fromRegion.lat + 90) * 0.55}%`}
                      x2={`${(toRegion.lng + 180) * 0.278}%`}
                      y2={`${(toRegion.lat + 90) * 0.55}%`}
                      stroke={t.urgency === "EMERGENCY" ? "rgb(239, 68, 68)" : "rgb(59, 130, 246)"}
                      strokeWidth="2"
                      strokeDasharray={t.urgency === "EMERGENCY" ? "5,5" : "0"}
                      markerEnd="url(#arrowhead)"
                      opacity="0.6"
                    />
                  );
                })}
              </svg>

              {/* Heatmap regions grid */}
              <div className="relative z-10 grid grid-cols-4 gap-2 md:grid-cols-6">
                {heatmapRegions.concat(heatmapRegions.slice(0, 6)).map((r, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, scale: 0.8 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className={`group relative aspect-square rounded-xl ${tone(r.demand)} p-2 text-xs text-white/95 cursor-pointer transition-all hover:scale-105 hover:shadow-[var(--shadow-elegant)] hover:z-20`}
                    title={`${r.region}: Demand ${r.demand}, Shortages ${r.shortage}`}
                  >
                    <div className="font-medium truncate">{r.region}</div>
                    <div className="absolute bottom-2 left-2 font-display text-lg font-bold">{r.demand}</div>
                    <div className="absolute bottom-2 right-2 text-[10px] opacity-80">{r.shortage} short</div>
                    <div className="absolute inset-0 rounded-xl border-2 border-white/0 group-hover:border-white/30 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
              AI-clustered regional demand index from prescription, inventory and disease signals. Colored lines show active medicine transfers with ETA tracking. Red dashed lines = Emergency priority. Click any region for drill-down analysis.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Active Disease Hotspots</CardTitle></CardHeader>
            <CardContent className="space-y-2 max-h-96 overflow-y-auto">
              {heatmapRegions.slice(0, 8).map((r) => (
                <motion.div 
                  key={r.region} 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between border-b border-border pb-2 last:border-0 hover:bg-muted/30 -mx-2 px-2 py-1 rounded transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-medium">{r.region}</div>
                    <div className="text-xs text-muted-foreground">{r.disease}</div>
                  </div>
                  <Badge variant="outline" className={
                    r.demand >= 80 ? "border-destructive/40 text-destructive" :
                    r.demand >= 65 ? "border-warning/40 text-warning" :
                    "border-primary/40 text-primary"
                  }>{r.demand}</Badge>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base flex items-center gap-2"><Zap className="h-4 w-4 text-warning" /> In-Transit Routes</CardTitle></CardHeader>
            <CardContent className="space-y-2 max-h-64 overflow-y-auto">
              {activeTransfers.map((t) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-primary/30 bg-primary/5 p-2.5 hover:bg-primary/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-mono text-xs font-semibold text-primary group-hover:text-primary/80">{t.id}</span>
                    <Badge className={t.urgency === "EMERGENCY" ? "bg-destructive" : "bg-primary"} variant="default">
                      {t.urgency}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">{t.medicine}</div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground mb-2">
                    <MapPin className="h-3 w-3" />
                    {t.from} → {t.to}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-primary font-semibold">ETA: {t.eta}</span>
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs gap-1">
                      <MapPin className="h-3 w-3" />
                      View
                    </Button>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-destructive" /> Critical Alerts</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-xs">
              <div className="rounded border border-destructive/30 bg-destructive/5 p-2">
                <div className="font-semibold text-destructive">Patna, Bihar</div>
                <p className="text-muted-foreground mt-0.5">Dengue NS1 Kit shortage. Routing from AIIMS Delhi. ETA 4h.</p>
              </div>
              <div className="rounded border border-warning/30 bg-warning/5 p-2">
                <div className="font-semibold text-warning">Kolkata, WB</div>
                <p className="text-muted-foreground mt-0.5">Platelet Concentrate critical. En route from Apollo. ETA 2h 30m.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
