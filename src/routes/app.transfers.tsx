import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Plus, MapPin, Calendar, AlertCircle } from "lucide-react";
import { useState } from "react";
import { CommandHeader } from "@/components/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { transfers, hospitals, inventory } from "@/lib/mock-data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/app/transfers")({
  head: () => ({ meta: [{ title: "Transfer Management — MedNet AI+" }] }),
  component: Transfers,
});

const columns = ["PENDING", "APPROVED", "DISPATCHED", "COMPLETED"] as const;
const colTone: Record<string, string> = {
  PENDING: "border-warning/40 text-warning",
  APPROVED: "border-info/40 text-info",
  DISPATCHED: "border-primary/40 text-primary",
  COMPLETED: "border-success/40 text-success",
};
const urgencyTone: Record<string, string> = {
  EMERGENCY: "bg-destructive text-destructive-foreground",
  HIGH: "bg-warning text-warning-foreground",
  NORMAL: "bg-secondary text-secondary-foreground",
};

function Transfers() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    sourceHospital: "",
    destHospital: "",
    medicine: "",
    quantity: "",
    urgency: "NORMAL",
    reason: "",
    expectedDate: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send this to a backend
    console.log("Transfer created:", formData);
    setIsOpen(false);
    setFormData({
      sourceHospital: "",
      destHospital: "",
      medicine: "",
      quantity: "",
      urgency: "NORMAL",
      reason: "",
      expectedDate: "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <CommandHeader title="Transfer Management" subtitle="Inter-hospital medicine redistribution · SAGA workflow" />
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-4 w-4" /> New Transfer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl">Create New Medicine Transfer</DialogTitle>
              <DialogDescription>
                Initiate an inter-hospital medicine redistribution request. The system will automatically match and route based on availability.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6 py-4">
              {/* Source & Destination */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="source" className="text-sm font-semibold">Source Hospital</Label>
                  <Select value={formData.sourceHospital} onValueChange={(v) => setFormData({...formData, sourceHospital: v})}>
                    <SelectTrigger id="source">
                      <SelectValue placeholder="Select source..." />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitals.map((h) => (
                        <SelectItem key={h.id} value={h.name}>
                          {h.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Hospital with surplus stock</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dest" className="text-sm font-semibold">Destination Hospital</Label>
                  <Select value={formData.destHospital} onValueChange={(v) => setFormData({...formData, destHospital: v})}>
                    <SelectTrigger id="dest">
                      <SelectValue placeholder="Select destination..." />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitals.map((h) => (
                        <SelectItem key={h.id} value={h.name}>
                          {h.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Hospital in need</p>
                </div>
              </div>

              {/* Medicine & Quantity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="medicine" className="text-sm font-semibold">Medicine</Label>
                  <Select value={formData.medicine} onValueChange={(v) => setFormData({...formData, medicine: v})}>
                    <SelectTrigger id="medicine">
                      <SelectValue placeholder="Select medicine..." />
                    </SelectTrigger>
                    <SelectContent>
                      {inventory.map((m) => (
                        <SelectItem key={m.batch} value={m.name}>
                          {m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Drug name & dosage</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="qty" className="text-sm font-semibold">Quantity (units)</Label>
                  <Input
                    id="qty"
                    type="number"
                    placeholder="e.g., 500"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="rounded-lg"
                  />
                  <p className="text-xs text-muted-foreground">Number of units needed</p>
                </div>
              </div>

              {/* Urgency & Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="urgency" className="text-sm font-semibold">Urgency Level</Label>
                  <Select value={formData.urgency} onValueChange={(v) => setFormData({...formData, urgency: v})}>
                    <SelectTrigger id="urgency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NORMAL">Normal</SelectItem>
                      <SelectItem value="HIGH">High Priority</SelectItem>
                      <SelectItem value="EMERGENCY">Emergency (Critical)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date" className="text-sm font-semibold">Expected Delivery Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.expectedDate}
                    onChange={(e) => setFormData({...formData, expectedDate: e.target.value})}
                    className="rounded-lg"
                  />
                </div>
              </div>

              {/* Reason */}
              <div className="space-y-2">
                <Label htmlFor="reason" className="text-sm font-semibold">Reason for Transfer</Label>
                <Textarea
                  id="reason"
                  placeholder="e.g., Critical shortage due to dengue outbreak, Patient surge, Stock rotation"
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  className="rounded-lg min-h-24"
                />
                <p className="text-xs text-muted-foreground">Helps system route more efficiently</p>
              </div>

              {/* Info Box */}
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-semibold mb-1">Smart Matching Enabled</p>
                    <p>The system will automatically find the best route, consolidate with other nearby demands, and optimize dispatch timing using SAGA workflow.</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90"
                  disabled={!formData.sourceHospital || !formData.destHospital || !formData.medicine || !formData.quantity}
                >
                  Create Transfer Request
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        {[
          { l: "Total Active", v: transfers.length, t: "" },
          { l: "Emergency", v: transfers.filter(t => t.urgency === "EMERGENCY").length, t: "text-destructive" },
          { l: "Avg Match Time", v: "4m 12s", t: "" },
          { l: "Success Rate (30d)", v: "98.2%", t: "text-success" },
        ].map((s) => (
          <Card key={s.l} className="p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className={`mt-1 font-display text-2xl font-semibold ${s.t}`}>{s.v}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col, ci) => {
          const items = transfers.filter((t) => t.status === col);
          return (
            <Card key={col}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-sm">
                  <Badge variant="outline" className={colTone[col]}>{col}</Badge>
                  <span className="text-xs text-muted-foreground">{items.length}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {items.length === 0 && (
                  <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">No transfers</div>
                )}
                {items.map((t, i) => (
                  <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ci * 0.05 + i * 0.04 }}
                    className="rounded-lg border border-border bg-card p-3 hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-muted-foreground group-hover:text-primary">{t.id}</span>
                      <Badge className={`${urgencyTone[t.urgency]} text-[10px]`}>{t.urgency}</Badge>
                    </div>
                    <div className="mt-2 text-sm font-medium">{t.medicine}</div>
                    <div className="text-xs text-muted-foreground">{t.qty} units</div>
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span className="truncate">{t.from}</span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                      <span className="truncate">{t.to}</span>
                    </div>
                    {t.eta !== "—" && (
                      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-primary font-semibold">
                        <Calendar className="h-3 w-3" />
                        ETA: {t.eta}
                      </div>
                    )}
                    {t.status === "DISPATCHED" && (
                      <Button size="sm" variant="ghost" className="w-full mt-2 h-7 text-xs gap-1 hover:bg-primary/20">
                        <MapPin className="h-3 w-3" />
                        View Map
                      </Button>
                    )}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
