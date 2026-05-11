import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { CommandHeader } from "@/components/app-sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { chatStarters } from "@/lib/mock-data";

export const Route = createFileRoute("/app/chatbot")({
  head: () => ({ meta: [{ title: "AI Health Assistant — MedNet AI+" }] }),
  component: Chatbot,
});

type Msg = { role: "user" | "ai"; text: string };

function Chatbot() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "Namaste 👋 I'm your MedNet AI assistant powered by Llama 3. I can explain prescriptions, check medicine availability, and guide you on dosage. How can I help today?" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [...m, {
        role: "ai",
        text: "Based on your prescription, **Metformin 850mg** should be taken twice daily — once with breakfast and once with dinner. Avoid alcohol while on this medication. Common side effects include mild nausea in the first week. Your next refill is predicted in 3 days; I can locate the nearest pharmacy with stock if you'd like.",
      }]);
    }, 700);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <CommandHeader title="AI Health Assistant" subtitle="Llama 3 8B · On-device · 14 languages" />
        <Badge variant="outline" className="gap-1.5 border-primary/40 text-primary"><Sparkles className="h-3 w-3" /> Beta</Badge>
      </div>

      <Card className="flex h-[calc(100vh-220px)] flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
              {m.role === "ai" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
              }`}>
                {m.text}
              </div>
              {m.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <User className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="border-t border-border bg-muted/20 p-4">
          {msgs.length <= 1 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {chatStarters.map((s) => (
                <button key={s} onClick={() => send(s)}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs hover:border-primary/40 hover:text-primary transition-colors">
                  {s}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about a medicine, dosage, or symptom…" />
            <Button type="submit" size="icon"><Send className="h-4 w-4" /></Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
