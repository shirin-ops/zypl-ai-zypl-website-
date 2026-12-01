"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Bot, User } from "lucide-react";

const convo = [
  { who: "user", t: "Build a PD model on the SME loans file. Default flag is the target." },
  { who: "bot", t: "Got it. Classification, target default_flag, NPL 7.8%. I suggest an out-of-time split: train 2022–2024, test 2025. Approve?" },
  { who: "user", t: "Approve. Data is thin — add synthetic." },
  { who: "bot", t: "Running zEDGE at 10% synthetic share. Leakage check passed, no overfitting detected. Best model: CatBoost + calibration, Gini 43.8 (+2.8 vs baseline)." },
  { who: "user", t: "Deploy it and send to zypl.admin." },
  { who: "bot", t: "Done. Endpoint is live and the model is installed in zypl.admin with monitoring on. ✅" },
];

export default function AgentChat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || n >= convo.length) return;
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 300 : 1300);
    return () => clearTimeout(t);
  }, [inView, n]);
  return (
    <div ref={ref} className="rounded-3xl border border-line bg-white p-5 shadow-xl shadow-ink/5">
      <div className="flex items-center gap-2 border-b border-line pb-4">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-white"><Bot className="h-4 w-4" /></span>
        <span className="font-semibold">Lucid Agent</span>
        <span className="ml-auto rounded-full bg-paper px-2 py-1 text-xs text-muted">Interactive mode</span>
      </div>
      <div className="mt-4 min-h-[380px] space-y-3">
        {convo.slice(0, n).map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`flex gap-2 ${m.who === "user" ? "justify-end" : ""}`}>
            {m.who === "bot" && <Bot className="mt-2 h-4 w-4 shrink-0 text-brand" />}
            <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.who === "user" ? "bg-ink text-white" : "bg-paper"}`}>{m.t}</p>
            {m.who === "user" && <User className="mt-2 h-4 w-4 shrink-0 text-muted" />}
          </motion.div>
        ))}
        {n < convo.length && inView && (
          <div className="flex gap-1 pl-6">
            {[0, 1, 2].map((i) => <motion.span key={i} className="h-2 w-2 rounded-full bg-muted/50" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} />)}
          </div>
        )}
      </div>
    </div>
  );
}
