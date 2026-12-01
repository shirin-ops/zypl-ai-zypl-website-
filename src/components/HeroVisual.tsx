"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

function rng(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

export default function HeroVisual() {
  const pts = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 90 }, (_, i) => {
      const rare = i % 11 === 0;
      const syn = i % 4 === 0;
      return { x: 8 + r() * 84, y: 10 + r() * 80, rare, syn, d: r() * 2 };
    });
  }, []);
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl">
      <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-sm" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        {pts.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.rare ? 1.3 : 0.7}
            fill={p.rare ? "#ff6b5b" : p.syn ? "#10b981" : "rgba(255,255,255,.55)"}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, p.syn ? 0.4 : 1], scale: 1, cy: [p.y, p.y - 1.5, p.y] }}
            transition={{ delay: 0.6 + p.d * 0.6, duration: 4 + p.d * 2, repeat: Infinity, repeatType: "mirror" }}
          />
        ))}
        <motion.path
          d="M5 80 C 25 78, 35 60, 50 50 S 80 22, 95 18"
          fill="none"
          stroke="url(#hv)"
          strokeWidth="0.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.8, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="hv" x1="0" x2="1">
            <stop offset="0" stopColor="#059669" />
            <stop offset="1" stopColor="#6ee7b7" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="keep-light absolute -left-4 top-6 w-56 animate-float rounded-2xl bg-white p-4 text-ink shadow-2xl sm:-left-10"
      >
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">Application #48213</p>
        <div className="mt-2 flex items-end justify-between">
          <span className="font-display text-4xl font-bold">742</span>
          <span className="flex items-center gap-1 rounded-full bg-lime px-2 py-1 text-xs font-semibold"><CheckCircle2 className="h-3.5 w-3.5" />Approved</span>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-paper">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2" initial={{ width: 0 }} animate={{ width: "78%" }} transition={{ delay: 1.6, duration: 1.2 }} />
        </div>
        <p className="mt-2 text-xs text-muted">PD 2.1% · decided in 180 ms</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 3 }}
        animate={{ opacity: 1, y: 0, rotate: 3 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute -right-2 bottom-8 w-60 rounded-2xl border border-white/10 bg-ink-2/90 p-4 text-white shadow-2xl backdrop-blur sm:-right-8"
        style={{ animation: "float 7s ease-in-out infinite 1s" }}
      >
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-white/50"><Sparkles className="h-3.5 w-3.5 text-lime" />zEDGE generator</p>
        <p className="mt-2 font-display text-2xl font-bold">+12,400 <span className="text-sm font-medium text-white/50">synthetic rows</span></p>
        <div className="mt-3 flex items-end gap-1">
          {[30, 42, 38, 55, 61, 58, 72, 80].map((h, i) => (
            <motion.span key={i} className="w-full rounded-sm bg-gradient-to-t from-brand to-brand-2" initial={{ height: 0 }} animate={{ height: h * 0.5 }} transition={{ delay: 1.8 + i * 0.08 }} />
          ))}
        </div>
        <p className="mt-2 text-xs text-white/50">Rare defaults: <span className="text-coral">●</span> real · <span className="text-lime">●</span> synthetic</p>
      </motion.div>
    </div>
  );
}
