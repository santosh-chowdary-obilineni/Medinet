import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Activity, ArrowRight, Shield, Zap, Globe2, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — MedNet AI+" }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [role, setRole] = useState("hospital");
  const dest: Record<string, string> = {
    user: "/app/user", hospital: "/app/hospital", pharma: "/app/pharma", admin: "/app/admin",
  };
  
  const features = [
    { icon: Zap, text: "AI-Powered Forecasting", subtext: "94.6% accuracy" },
    { icon: Globe2, text: "National Network", subtext: "8,847 hospitals" },
    { icon: Shield, text: "Enterprise Secure", subtext: "End-to-end encrypted" },
    { icon: Users, text: "Real-time Collaboration", subtext: "Live data sync" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute top-0 -left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      
      <div className="relative z-10 grid min-h-screen lg:grid-cols-2">
        {/* Left Panel - Premium Brand */}
        <div className="hidden lg:flex flex-col justify-between p-12">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
                <Activity className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xl font-bold tracking-tight text-white">MedNet AI<span className="text-cyan-400">+</span></span>
                <span className="text-xs font-medium text-blue-200">National Health Intelligence</span>
              </div>
            </Link>
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-display text-3xl font-bold leading-snug text-white mb-4">
                National Healthcare Redefined
              </p>
              <p className="text-blue-100 text-lg leading-relaxed">
                Real-time medicine redistribution, AI-powered demand forecasting, and emergency dispatch coordination — all in one secure national platform.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-4 hover:bg-white/10 transition-colors">
                    <Icon className="h-5 w-5 text-cyan-400 mb-2" />
                    <div className="text-sm font-semibold text-white">{f.text}</div>
                    <div className="text-xs text-blue-200 mt-1">{f.subtext}</div>
                  </div>
                );
              })}
            </div>

            {/* Testimonial */}
            <div className="border-l-2 border-cyan-400 pl-4">
              <p className="text-white/90 italic">
                "MedNet AI+ cut our medicine waste by 38% and prevented 14 critical shortages in one quarter."
              </p>
              <p className="text-xs text-blue-300 mt-2 font-medium">— Director of Pharmacy, AIIMS Network</p>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-2 text-xs text-blue-200">
              <Shield className="h-4 w-4" />
              <span>HIPAA Compliant • ISO 27001 Certified • 99.8% Uptime SLA</span>
            </div>
          </div>

          {/* Stats Footer */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold text-cyan-400">₹18.4 Cr</div>
              <div className="text-xs text-blue-200 mt-1">Medicine Waste Saved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">94.6%</div>
              <div className="text-xs text-blue-200 mt-1">Forecast Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">8,847</div>
              <div className="text-xs text-blue-200 mt-1">Hospitals Online</div>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="flex items-center justify-center p-6 md:p-8 lg:p-12">
          <div className="w-full max-w-sm">
            {/* Card Container */}
            <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl p-8 md:p-10">
              {/* Header */}
              <div className="mb-8">
                <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                  Access Your Console
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                  Select your role to continue to MedNet AI+
                </p>
              </div>

              {/* Role Selector */}
              <div className="mb-8">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-3">
                  Role Selection
                </label>
                <Tabs value={role} onValueChange={setRole} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 bg-slate-100 p-1 rounded-lg">
                    <TabsTrigger value="user" className="text-xs font-medium rounded-md data-[state=active]:shadow-sm">User</TabsTrigger>
                    <TabsTrigger value="hospital" className="text-xs font-medium rounded-md data-[state=active]:shadow-sm">Hospital</TabsTrigger>
                    <TabsTrigger value="pharma" className="text-xs font-medium rounded-md data-[state=active]:shadow-sm">Pharma</TabsTrigger>
                    <TabsTrigger value="admin" className="text-xs font-medium rounded-md data-[state=active]:shadow-sm">Admin</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Login Form */}
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); nav({ to: dest[role] }); }}>
                <div>
                  <Label htmlFor="email" className="text-sm font-semibold text-slate-900">Email or Hospital ID</Label>
                  <Input 
                    id="email" 
                    defaultValue="demo@mednet.health" 
                    className="mt-2 rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" 
                  />
                </div>

                <div>
                  <Label htmlFor="pw" className="text-sm font-semibold text-slate-900">Password</Label>
                  <Input 
                    id="pw" 
                    type="password" 
                    defaultValue="demo1234" 
                    className="mt-2 rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" 
                  />
                </div>

                {/* Features by Role */}
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3">
                  <div className="text-xs font-semibold text-blue-900 mb-2">
                    {role === "user" && "👤 Patient: Prescription management, health alerts"}
                    {role === "hospital" && "🏥 Hospital: Inventory, transfers, demand forecasting"}
                    {role === "pharma" && "🏭 Pharma: Production, supply chain, forecasting"}
                    {role === "admin" && "🛡️ Admin: National command center, emergency routing"}
                  </div>
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {/* Demo Mode Notice */}
                <p className="text-center text-xs text-slate-600 leading-relaxed">
                  <Badge variant="secondary" className="mb-2">Demo Mode</Badge>
                  <br />
                  Any email/password work. Full feature set enabled. Don't have an account? <Link to="/" className="text-blue-600 font-semibold hover:underline">Request access</Link>
                </p>
              </form>

              {/* Security Note */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-start gap-3 text-xs text-slate-600">
                  <Shield className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Secure Access</p>
                    <p className="mt-0.5">This platform meets HIPAA and DGFT healthcare data standards. End-to-end encryption for all medical data.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Logo */}
            <div className="lg:hidden mt-8 text-center">
              <Link to="/" className="inline-flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                  <Activity className="h-5 w-5" />
                </div>
                <span className="font-display text-sm font-bold">MedNet AI<span className="text-cyan-500">+</span></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
