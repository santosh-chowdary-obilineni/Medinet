import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity, ArrowRight, Bot, Brain, Hospital, Map, Pill, ShieldCheck,
  Siren, Sparkles, Stethoscope, Truck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MedNet AI+ — National Healthcare Intelligence Platform" },
      { name: "description", content: "AI-powered medicine coordination, shortage prevention, and inter-hospital redistribution at national scale." },
      { property: "og:title", content: "MedNet AI+ — National Healthcare Intelligence" },
      { property: "og:description", content: "Reduce waste. Prevent shortages. Save lives with AI." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Brain, title: "AI Demand Forecasting", desc: "Prophet, ARIMA & LSTM ensembles predict medicine demand 14 days ahead with 94% accuracy." },
  { icon: Truck, title: "Inter-Hospital Transfers", desc: "Automated SAGA workflow routes surplus to shortage hospitals in minutes, not days." },
  { icon: Bot, title: "Llama 3 Health Assistant", desc: "Multilingual on-device AI guides patients on dosage, refills and side effects." },
  { icon: Pill, title: "Prescription OCR", desc: "Tesseract + spaCy NER extracts medicine, dosage and duration from any handwritten script." },
  { icon: Map, title: "Geo Intelligence", desc: "Live national heatmap of shortages, disease spread and cold-chain breaches." },
  { icon: Siren, title: "Emergency Routing", desc: "Critical alerts dispatch in <60s to admins, hospitals and pharma simultaneously." },
];

const roles = [
  { icon: Stethoscope, label: "Patients", color: "text-info" },
  { icon: Hospital, label: "Hospitals", color: "text-primary" },
  { icon: Activity, label: "Pharma", color: "text-success" },
  { icon: ShieldCheck, label: "Admins", color: "text-warning" },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Activity className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="font-display text-base font-bold tracking-tight">MedNet AI<span className="text-primary">+</span></span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#modules" className="hover:text-foreground">Modules</a>
            <a href="#impact" className="hover:text-foreground">Impact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/login">Sign in</Link></Button>
            <Button asChild size="sm"><Link to="/app/admin">Launch Console <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link></Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-5 gap-1.5 border-primary/30 bg-primary/5 text-primary">
              <Sparkles className="h-3 w-3" /> National Pilot · 8,142 hospitals connected
            </Badge>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              The intelligence layer for <span className="text-gradient">national healthcare</span>.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              MedNet AI+ predicts shortages, redistributes surplus, prevents waste and guides patients —
              for hospitals, pharma and government, in one secure platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="shadow-[var(--shadow-elegant)]">
                <Link to="/app/admin">Open Command Center <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline"><Link to="/app/chatbot">Try AI Assistant</Link></Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {roles.map((r) => (
                <div key={r.label} className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs">
                  <r.icon className={`h-3.5 w-3.5 ${r.color}`} /> {r.label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* KPI strip */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-3 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur md:grid-cols-4">
            {[
              { k: "₹128 Cr", v: "Medicine waste prevented" },
              { k: "412k", v: "Lives served" },
              { k: "94.6%", v: "Forecast accuracy" },
              { k: "<60s", v: "Emergency dispatch" },
            ].map((s) => (
              <div key={s.v} className="rounded-xl p-3 text-center">
                <div className="font-display text-2xl font-semibold text-foreground md:text-3xl">{s.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-muted/20 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 max-w-2xl">
            <Badge variant="outline" className="mb-3">Capabilities</Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Built like a national command center.</h2>
            <p className="mt-3 text-muted-foreground">Every module is production-grade, role-segregated, and audit-traced end-to-end.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-colors">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 transition-all group-hover:bg-primary/10" />
                <div className="relative">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="impact" className="py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-10 md:p-14">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Ready to coordinate your network?</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">Open any role-specific console below to explore the live demo.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button asChild><Link to="/app/user">User Console</Link></Button>
                <Button asChild variant="outline"><Link to="/app/hospital">Hospital</Link></Button>
                <Button asChild variant="outline"><Link to="/app/pharma">Pharma</Link></Button>
                <Button asChild variant="outline"><Link to="/app/admin">Admin</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © 2026 MedNet AI+ · National Healthcare Intelligence Platform
      </footer>
    </div>
  );
}
