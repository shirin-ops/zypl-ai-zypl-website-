"use client";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Zap, Sparkles } from "lucide-react";

type Engine = "zgan" | "zedge";
const REAL = [12, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
const SYN: Record<Engine, number[]> = {
  // zGAN: sharp clusters right at the extreme tail
  zgan: [0, 0, 0, 0, 0, 0, 0, 1, 2, 4, 5, 6],
  // zEDGE: smoother spread across the whole risky half
  zedge: [0, 0, 0, 0, 1, 2, 2, 3, 3, 3, 3, 3],
};
const REALC = "#64748b"; // slate — real borrowers
const MAG = "#6aa9ac";   // turquoise — synthetic borrowers
const CYAN = "#b5dfe1";  // light turquoise — model / active state

const steps = [
  { k: "1. Your data", t: "Your bank’s loan history: plenty of good borrowers, very few defaults — the risky end of the chart is almost empty." },
  { k: "2. Choose one engine", t: "In Lucid you pick ONE synthetic data engine for each run: zGAN or zEDGE. They never run together — test both in separate runs and keep the better report." },
  { k: "3. Generate", t: "" },
  { k: "4. Lucid trains", t: "Lucid trains the scoring model on your real data plus the synthetic rows from the engine you chose." },
  { k: "5. The model works", t: "The trained model scores every new application, explains the reasons and recommends approve, refer or decline." },
];
const genText: Record<Engine, string> = {
  zgan: "zGAN generates sharp, realistic rare cases right at the extreme high-risk tail — fast, and great for defaults and fraud.",
  zedge: "zEDGE generates a smoother, more stable spread of risky borrowers using latent diffusion — predictable results on complex data.",
};

function DotChart({ syn, show, curve = false, faded = false, small = false, synDelay = 0 }: { syn?: number[]; show: boolean; curve?: boolean; faded?: boolean; small?: boolean; synDelay?: number }) {
  const cols = REAL.length;
  const gy = small ? 4.2 : 6;
  const gx = small ? 20 : 24;
  const r = small ? 1.6 : 2.2;
  const rows = 18;
  const W = cols * gx;
  const H = rows * gy;
  const x = (c: number) => gx / 2 + c * gx;
  const y = (i: number) => H - gy / 2 - i * gy;
  let k = 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" aria-hidden>
      {REAL.map((n, c) =>
        Array.from({ length: n }, (_, i) => <circle key={`r${c}-${i}`} cx={x(c)} cy={y(i)} r={r} fill={REALC} opacity={faded ? 0.25 : curve ? 0.45 : 0.85} />)
      )}
      {syn &&
        syn.map((n, c) =>
          Array.from({ length: n }, (_, i) => {
            const d = synDelay + (k++) * 0.015;
            return (
              <motion.circle
                key={`s${c}-${i}`}
                cx={x(c)}
                cy={y(REAL[c] + i)}
                r={r}
                fill={MAG}
                initial={false}
                animate={{ opacity: show ? (curve ? 0.6 : 1) : 0, scale: show ? 1 : 0 }}
                transition={{ delay: show ? d : 0, duration: 0.2 }}
                style={{ transformOrigin: `${x(c)}px ${y(REAL[c] + i)}px` }}
              />
            );
          })
        )}
      {curve && (
        <motion.path
          d={`M ${x(0)} ${y(0)} C ${W * 0.45} ${y(0)}, ${W * 0.55} ${y(13)}, ${x(cols - 1)} ${y(14)}`}
          fill="none"
          stroke={CYAN}
          strokeWidth={small ? 1.5 : 2}
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: show ? 0.15 : 0 }}
        />
      )}
    </svg>
  );
}

const card = "rounded-2xl border bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4 transition-all duration-300";

export default function LucidHowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-150px" });
  const [step, setStep] = useState(0);
  const [engine, setEngine] = useState<Engine>("zgan");
  const [playing, setPlaying] = useState(true);
  

  useEffect(() => {
    if (!playing || !inView) return;
    const t = setTimeout(() => {
      if (step < 4) setStep(step + 1);
      else {
        // next loop shows the other engine, to make the "either/or" obvious
        setEngine((e) => (e === "zgan" ? "zedge" : "zgan"));
        setStep(0);
      }
    }, step === 4 ? 3000 : 1900);
    return () => clearTimeout(t);
  }, [step, playing, inView]);

  const pick = (e: Engine) => { setEngine(e); setStep((s) => Math.max(s, 2)); setPlaying(false); };
  const active = (i: number) => step === i;
  const on = (i: number) => step >= i;
  const ring = (i: number) => (active(i) ? "border-[#6aa9ac]/70 shadow-[0_0_40px_-15px_#6aa9ac]" : "border-white/10");
  const caption = step === 2 ? genText[engine] : steps[step].t;

  const engineCard = (e: Engine) => {
    const chosen = engine === e;
    const used = on(1) && chosen;
    const dimmed = on(1) && !chosen;
    const meta = e === "zgan"
      ? { name: "zGAN", sub: "GAN · first generation", d: "Two networks compete to create realistic rare cases — sharp at the extreme tail.", I: Zap }
      : { name: "zEDGE", sub: "Latent diffusion · next generation", d: "Learns to build borrowers out of noise — a smoother, more stable spread.", I: Sparkles };
    return (
      <motion.button
        type="button"
        onClick={() => pick(e)}
        animate={{ opacity: dimmed ? 0.38 : 1, scale: used && (active(1) || active(2)) ? 1.01 : 1 }}
        className={`${card} relative w-full text-left ${used && (active(1) || active(2)) ? "border-[#6aa9ac]/70 shadow-[0_0_40px_-15px_#6aa9ac]" : "border-white/10"} ${dimmed ? "grayscale" : ""}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50"><meta.I className="h-3.5 w-3.5" style={{ color: MAG }} />{meta.sub}</p>
            <p className="mt-1 font-display text-lg font-bold">{meta.name}</p>
          </div>
          <span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${chosen && on(1) ? "border-[#6aa9ac]" : "border-white/25"}`}>
            {chosen && on(1) && <motion.span layoutId="enginedot" className="h-3 w-3 rounded-full" style={{ background: MAG }} />}
          </span>
        </div>
        <p className="mt-1 text-xs text-white/60">{meta.d}</p>
        <div className="mt-3"><DotChart small syn={SYN[e]} show={on(2) && chosen} /></div>
        <div className="mt-2 flex justify-between border-t border-white/10 pt-2 text-[11px] text-white/40"><span>Low risk</span><span>High risk</span></div>
        <AnimatePresence>
          {dimmed && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute right-3 top-11 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/70">
              Not used in this run
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
  };

  return (
    <div ref={ref} className="relative text-white">
      {/* progress */}
      <div className="mb-4 h-px w-full rounded-full bg-white/10">
        <motion.div className="h-full" style={{ background: `linear-gradient(90deg, transparent, ${CYAN})`, boxShadow: `0 0 12px 1px ${CYAN}` }} animate={{ width: `${((step + 1) / 5) * 100}%` }} transition={{ duration: 0.3 }} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,3fr)]">
        {/* bank */}
        <div className={`${card} flex flex-col ${ring(0)}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Your bank</p>
          <p className="mt-1 font-display text-lg font-bold">Loan history</p>
          <p className="mt-1 text-xs text-white/60">Real borrowers. Few defaults and no crisis years, so the risky end is almost empty.</p>
          <div className="mt-auto pt-4"><DotChart small show={false} /></div>
          <div className="mt-2 flex justify-between border-t border-white/10 pt-2 text-[11px] text-white/40"><span>Low risk</span><span>High risk</span></div>
        </div>

        {/* lucid */}
        <div className="rounded-3xl border border-dashed border-white/15 p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-3 px-1">
            <span className="font-display text-base font-bold" style={{ color: CYAN }}>Lucid</span>
            <p className="text-xs text-white/60">No-code platform. Your team builds and deploys scoring models with zypl’s technology — without writing code.</p>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            {/* engines: either / or */}
            <div className={`relative rounded-3xl p-1 transition ${active(1) ? "bg-[#6aa9ac]/5" : ""}`}>
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Synthetic data · choose one</p>
              <div className="space-y-2">
                {engineCard("zgan")}
                <div className="relative flex items-center justify-center">
                  <span className="absolute inset-x-6 h-px bg-white/10" />
                  <motion.span
                    animate={active(1) ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                    transition={{ repeat: active(1) ? Infinity : 0, duration: 0.8 }}
                    className="relative rounded-full border border-white/20 bg-ink px-3 py-0.5 font-display text-xs font-bold tracking-widest"
                  >
                    OR
                  </motion.span>
                </div>
                {engineCard("zedge")}
              </div>
            </div>

            {/* model */}
            <div className={`${card} flex flex-col ${active(3) || active(4) ? "border-[#6aa9ac]/70 shadow-[0_0_40px_-15px_#6aa9ac]" : "border-white/10"}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Model</p>
              <p className="mt-1 font-display text-lg font-bold">Trained scoring model</p>
              <p className="mt-1 text-xs text-white/60">
                Trained on your data plus <span style={{ color: MAG }} className="font-semibold">{engine === "zgan" ? "zGAN" : "zEDGE"}</span> synthetic rows.
              </p>
              <div className="mt-4"><DotChart syn={SYN[engine]} show={on(3)} curve synDelay={0.1} /></div>
              <div className="mt-2 flex justify-between border-t border-white/10 pt-2 text-[11px] text-white/40"><span>Lower risk</span><span>Higher risk</span></div>
              <ul className="mt-4 space-y-2">
                {[
                  ["Scores every application", "Probability of default for each new applicant, in real time via API"],
                  ["Explains the decision", "SHAP factors and a plain-language reason behind every score"],
                  ["Recommends a decision", "Approve, refer or decline based on your thresholds"],
                  ["Passes a quality gate", "Validated on blind, out-of-time data before it goes live"],
                ].map(([t, d], i) => (
                  <motion.li key={t} initial={false} animate={{ opacity: on(4) ? 1 : 0.15, x: on(4) ? 0 : -6 }} transition={{ delay: on(4) ? i * 0.12 : 0 }} className="flex gap-3">
                    <span className="font-mono text-xs" style={{ color: CYAN }}>0{i + 1}</span>
                    <span><span className="block text-xs font-semibold">{t}</span><span className="text-[11px] leading-tight text-white/50">{d}</span></span>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-auto border-t border-white/10 pt-2 text-[11px] text-white/40">Runs on-prem or in the cloud · every function also available via API</p>
            </div>
          </div>
        </div>
      </div>

      {/* controls */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {steps.map((s, i) => (
          <button key={s.k} onClick={() => { setStep(i); setPlaying(false); }} className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${active(i) ? "border-transparent text-ink" : "border-white/15 text-white/80 hover:border-white/40"}`} style={active(i) ? { background: CYAN } : undefined}>
            {s.k}
          </button>
        ))}
        <button onClick={() => setPlaying((p) => !p)} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium hover:border-white/40">
          {playing ? <><Pause className="h-3.5 w-3.5" />Pause</> : <><Play className="h-3.5 w-3.5" />Play</>}
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={step + engine} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="mt-4 min-h-[3.5rem] max-w-2xl text-base font-medium leading-snug text-white/85 sm:text-lg">
          {caption}
        </motion.p>
      </AnimatePresence>
      
    </div>
  );
}
