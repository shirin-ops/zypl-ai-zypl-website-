"use client";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, Zap, ShieldCheck } from "lucide-react";

// Revolut-style scroll transition: a full-screen hero frame shrinks into the
// centre card, a panel with the headline rises behind it, and two side cards slide out.
function useViewport() {
  const [v, setV] = useState({ w: 1440, h: 900 });
  useEffect(() => {
    const on = () => setV({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return v;
}

function CardUI({ kind }: { kind: "score" | "gen" | "decide" }) {
  if (kind === "score")
    return (
      <div className="keep-light w-[220px] rounded-2xl bg-white/95 p-4 text-ink shadow-2xl backdrop-blur">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">Lucid · credit model</p>
        <div className="mt-1 flex items-end justify-between">
          <span className="font-display text-4xl font-bold">742</span>
          <span className="mb-1 flex items-center gap-1 rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-white"><CheckCircle2 className="h-3 w-3" />Approved</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-[#e8ecef]"><div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand to-brand-2" /></div>
        <p className="mt-2 text-[11px] text-muted">PD 2.1% · decided in 180 ms</p>
      </div>
    );
  if (kind === "gen")
    return (
      <div className="w-[200px] rounded-2xl bg-ink/80 p-3.5 text-white shadow-2xl backdrop-blur">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/60"><Sparkles className="h-3 w-3 text-lime" />zGAN / zEDGE</p>
        <p className="mt-1 font-display text-2xl font-bold">+12,400</p>
        <p className="text-[11px] text-white/60">synthetic rare defaults</p>
      </div>
    );
  return (
    <div className="w-[200px] rounded-2xl bg-ink/80 p-3.5 text-white shadow-2xl backdrop-blur">
      <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/60"><ShieldCheck className="h-3 w-3 text-lime" />zypl.admin</p>
      <p className="mt-1 font-display text-2xl font-bold">180 ms</p>
      <p className="text-[11px] text-white/60">from application to decision</p>
    </div>
  );
}

function DotsBg({ seed = 1, dense = 60 }: { seed?: number; dense?: number }) {
  const pts = Array.from({ length: dense }, (_, i) => {
    const r = Math.sin(i * 12.9898 * seed) * 43758.5453;
    const f = r - Math.floor(r);
    const g = Math.sin(i * 78.233 * seed) * 12345.678;
    return { x: f * 100, y: (g - Math.floor(g)) * 100, big: i % 9 === 0 };
  });
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.big ? 0.7 : 0.35} fill={p.big ? "#a7f3d0" : "rgba(255,255,255,.35)"} />)}
    </svg>
  );
}

export default function ScrollShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { w, h } = useViewport();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const mobile = w < 640;
  const cw = mobile ? w * 0.29 : Math.min(300, w * 0.24);
  const ch = cw * 1.36;
  const gap = mobile ? 8 : 22;
  const cardTop = h * (mobile ? 0.46 : 0.42);
  const s = cw / 300; // scale for card UI

  // centre frame: full screen → card
  const left = useTransform(p, [0, 0.42], [0, (w - cw) / 2]);
  const top = useTransform(p, [0, 0.42], [0, cardTop]);
  const width = useTransform(p, [0, 0.42], [w, cw]);
  const height = useTransform(p, [0, 0.42], [h, ch]);
  const radius = useTransform(p, [0, 0.3, 0.42], [0, 24, 28]);
  const heroText = useTransform(p, [0, 0.16], [1, 0]);
  const heroY = useTransform(p, [0, 0.16], [0, -40]);
  const ui = useTransform(p, [0, 0.42], [1.25, s * 1.1]);

  // panel + headline
  const panelOpacity = useTransform(p, [0.18, 0.4], [0, 1]);
  const panelY = useTransform(p, [0.18, 0.42], [80, 0]);
  const titleOpacity = useTransform(p, [0.36, 0.52], [0, 1]);
  const titleY = useTransform(p, [0.36, 0.52], [24, 0]);

  // side cards
  const sideOpacity = useTransform(p, [0.46, 0.66], [0, 1]);
  const off = cw + gap;
  const leftX = useTransform(p, [0.46, 0.7], [0, -off]);
  const rightX = useTransform(p, [0.46, 0.7], [0, off]);
  const sideScale = useTransform(p, [0.46, 0.7], [0.85, 0.94]);

  const side = (x: MotionValue<number>, kind: "gen" | "decide", grad: string, seed: number) => (
    <motion.div
      style={{ left: (w - cw) / 2, top: cardTop + ch * 0.04, width: cw, height: ch * 0.94, x, opacity: sideOpacity, scale: sideScale }}
      className={`absolute overflow-hidden rounded-[22px] bg-gradient-to-br ${grad}`}
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <DotsBg seed={seed} dense={40} />
      <div className="absolute bottom-3 left-1/2 origin-bottom" style={{ transform: `translateX(-50%) scale(${s * 1.25})` }}>
        <CardUI kind={kind} />
      </div>
      <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur">
        {kind === "gen" ? <Zap className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
      </span>
    </motion.div>
  );

  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* panel behind the cards */}
        <motion.div style={{ opacity: panelOpacity, y: panelY }} className="absolute inset-x-3 bottom-0 top-16 rounded-t-[2.5rem] bg-white sm:inset-x-8" />
        <motion.div style={{ opacity: titleOpacity, y: titleY }} className="absolute inset-x-0 top-[13vh] px-4 text-center">
          <h2 className="font-display text-4xl font-bold leading-[1.02] sm:text-6xl">Your scoring, reimagined.</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">Generate the rare events your data is missing, build a model without code, and decide in milliseconds — all on one zypl stack.</p>
          <Link href="/products/lucid" className="btn-dark mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand">
            Explore the products <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {side(leftX, "gen", "from-[#064e3b] via-[#047857] to-[#10b981]", 3)}
        {side(rightX, "decide", "from-[#0f172a] via-[#134e4a] to-[#0d9488]", 7)}

        {/* centre frame (starts full-screen) */}
        <motion.div style={{ left, top, width, height, borderRadius: radius }} className="absolute z-10 overflow-hidden bg-gradient-to-br from-[#022c22] via-[#047857] to-[#34d399] shadow-2xl">
          <div className="absolute inset-0 bg-grid opacity-50" />
          <DotsBg seed={1} dense={90} />
          <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#6ee7b7]/40 blur-[100px]" />
          <motion.div style={{ opacity: heroText, y: heroY }} className="absolute left-0 top-0 max-w-2xl px-6 pt-28 text-white sm:px-16 sm:pt-36">
            <h2 className="font-display text-5xl font-bold leading-[0.95] sm:text-8xl">Decisions &amp; beyond</h2>
            <p className="mt-5 max-w-md text-base text-white/80 sm:text-lg">This is credit scoring, redefined. Approve more people with less risk — even when your data has never seen it coming.</p>
            <Link href="/contact" className="keep-light mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink">Book a demo <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
          <motion.div style={{ scale: ui }} className="absolute bottom-[6%] left-1/2 origin-bottom -translate-x-1/2">
            <CardUI kind="score" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
