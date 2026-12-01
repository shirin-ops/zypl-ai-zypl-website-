"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

function rng(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
function gauss(r: () => number) { return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r()); }

type Mode = "real" | "zgan" | "zedge";
export default function SyntheticScatter() {
  const [mode, setMode] = useState<Mode>("real");
  const { good, bad, synZgan, synZedge } = useMemo(() => {
    const r = rng(42);
    const good = Array.from({ length: 220 }, () => ({ x: 38 + gauss(r) * 14, y: 58 + gauss(r) * 13 }));
    const bad = [[74, 24], [80, 30], [70, 18], [86, 22], [24, 22], [20, 28]].map(([x, y]) => ({ x, y }));
    const synZgan = Array.from({ length: 34 }, (_, i) => { const c = bad[i % bad.length]; return { x: c.x + gauss(r) * 3.2, y: c.y + gauss(r) * 3.2 }; });
    const synZedge = Array.from({ length: 34 }, (_, i) => { const c = i % 3 === 0 ? { x: 22, y: 25 } : { x: 78, y: 24 }; return { x: c.x + gauss(r) * 6, y: c.y + gauss(r) * 5 }; });
    return { good, bad, synZgan, synZedge };
  }, []);
  const syn = mode === "zgan" ? synZgan : mode === "zedge" ? synZedge : [];
  const boundary = {
    real: "M0,8 C 30,10 60,6 100,10",
    zgan: "M0,36 C 15,38 25,30 50,32 S 85,40 100,36",
    zedge: "M0,38 C 20,40 30,34 50,36 S 80,42 100,38",
  }[mode];
  const stats = { real: { auc: "0.712", caught: "1 of 6" }, zgan: { auc: "0.751", caught: "5 of 6" }, zedge: { auc: "0.758", caught: "5 of 6" } }[mode];

  return (
    <div className="rounded-[2rem] border border-white/10 bg-ink-2 p-5 text-white sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex rounded-full bg-white/5 p-1">
          {([["real", "Real data only"], ["zgan", "+ zGAN"], ["zedge", "+ zEDGE"]] as [Mode, string][]).map(([k, l]) => (
            <button key={k} onClick={() => setMode(k)} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${mode === k ? "text-ink" : "text-white/60 hover:text-white"}`}>
              {mode === k && <motion.span layoutId="sm" className="absolute inset-0 rounded-full bg-lime" />}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-6 font-mono text-sm">
          <span><span className="text-white/40">AUC </span><motion.span key={stats.auc} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lime">{stats.auc}</motion.span></span>
          <span><span className="text-white/40">defaults caught </span><motion.span key={stats.caught} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{stats.caught}</motion.span></span>
        </div>
      </div>
      <svg viewBox="0 0 100 70" className="mt-6 w-full rounded-2xl bg-black/30">
        <motion.path d={boundary} animate={{ d: boundary }} transition={{ duration: 0.9, ease: "easeInOut" }} fill="rgba(255,107,91,0.08)" stroke="#ff6b5b" strokeDasharray="1.5 1" strokeWidth="0.4" />
        <motion.path d={boundary + " L100,0 L0,0 Z"} animate={{ d: boundary + " L100,0 L0,0 Z" }} transition={{ duration: 0.9 }} fill="rgba(255,107,91,0.07)" />
        {good.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="0.6" fill="rgba(255,255,255,.45)" />)}
        {bad.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="1.1" fill="#ff6b5b" />)}
        <AnimatePresence>
          {syn.map((p, i) => (
            <motion.circle key={mode + i} cx={p.x} cy={p.y} r="0.8" fill="#6aa9ac" initial={{ opacity: 0, r: 0 }} animate={{ opacity: 0.9, r: 0.8 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.02 }} />
          ))}
        </AnimatePresence>
        <text x="3" y="5" fontSize="2.4" fill="rgba(255,255,255,.4)">model flags as risky ↑</text>
      </svg>
      <div className="mt-4 flex flex-wrap gap-5 text-xs text-white/60">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-white/50" />Good borrowers (real)</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-coral" />Defaults (real, rare)</span>
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-lime" />Synthetic rare cases</span>
      </div>
      <p className="mt-3 text-[11px] text-white/35">Schematic illustration. zGAN concentrates on the exact rare cases; zEDGE spreads samples more smoothly across the risk region.</p>
    </div>
  );
}
