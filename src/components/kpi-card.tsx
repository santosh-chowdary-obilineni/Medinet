import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Minus, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { label: string; value: string | number; delta?: string; trend?: "up" | "down" | "neutral"; index?: number };

export function KpiCard({ label, value, delta, trend = "neutral", index = 0 }: Props) {
  const Icon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : null;
  const tone = trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground";
  const bgTone = trend === "up" ? "from-success/10 to-success/5" : trend === "down" ? "from-destructive/10 to-destructive/5" : "from-primary/10 to-primary/5";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-card via-card to-card/90 p-6 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300"
    >
      {/* Animated gradient background on hover */}
      <div className={cn(
        "absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100",
        bgTone
      )} />
      
      {/* Top accent line */}
      <div className={cn(
        "absolute top-0 left-0 h-1 w-0 bg-gradient-to-r transition-all duration-500 group-hover:w-full",
        trend === "up" ? "from-success to-transparent" : trend === "down" ? "from-destructive to-transparent" : "from-primary to-transparent"
      )} />

      <div className="relative z-10">
        {/* Label */}
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/80 group-hover:text-muted-foreground transition-colors">{label}</p>
        
        {/* Value with icon */}
        <div className="mt-3 flex items-baseline gap-3">
          <span className="font-display text-3xl font-bold tracking-tight bg-gradient-to-br from-foreground to-foreground/80 bg-clip-text text-transparent">
            {value}
          </span>
          {TrendIcon && (
            <TrendIcon className={cn("h-5 w-5 shrink-0", tone)} strokeWidth={2.5} />
          )}
        </div>
        
        {/* Delta indicator */}
        {delta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: (index * 0.08) + 0.2 }}
            className={cn("mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", tone)}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span className="text-xs">{delta}</span>
          </motion.div>
        )}
      </div>

      {/* Subtle corner accent */}
      <div className="absolute bottom-0 right-0 h-px w-1/3 bg-gradient-to-l from-primary/20 to-transparent" />
      <div className="absolute top-1/2 right-0 h-1/3 w-px bg-gradient-to-b from-primary/20 to-transparent" />
    </motion.div>
  );
}
