"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Database, Sparkles, Zap, ShieldCheck, Cpu, CheckCircle2, AlertTriangle, RotateCcw, Rocket, Copy, ArrowRight, Store, Briefcase, CreditCard, Loader2 } from "lucide-react";

type DS = { id: string; name: string; icon: typeof Store; rows: number; cols: number; npl: number; period: string; gini: number; lift: { zgan: number; zedge: number }; note: string };
const datasets: DS[] = [
  { id: "retail", name: "Retail consumer loans", icon: CreditCard, rows: 48210, cols: 64, npl: 3.2, period: "2021–2025", gini: 52.4, lift: { zgan: 0.9, zedge: 1.6 }, note: "Large book, stable behaviour" },
  { id: "sme", name: "SME working-capital loans", icon: Briefcase, rows: 6420, cols: 41, npl: 7.8, period: "2022–2025", gini: 41.0, lift: { zgan: 2.1, zedge: 2.8 }, note: "Small sample, thin files" },
  { id: "bnpl", name: "BNPL & micro-loans", icon: Store, rows: 121880, cols: 37, npl: 1.4, period: "2023–2025", gini: 47.5, lift: { zgan: 1.9, zedge: 1.5 }, note: "Very rare defaults" },
];

type Engine = "zgan" | "zedge";
const engines = {
  zgan: { name: "zGAN", tagline: "Fast and sharp on rare events", how: "Two neural networks compete: one invents synthetic borrowers, the other tries to tell them apart from real ones.", pros: ["Excellent at rare cases — defaults, fraud, crises", "Trains faster, fewer settings", "Peer-reviewed · NeurIPS 2025 workshop"], cons: "Can overfit to synthetic rows at high shares", time: "≈ 4 min", icon: Zap, grad: "from-lime to-brand-2" },
  zedge: { name: "zEDGE", tagline: "Next-gen diffusion — stable and predictable", how: "Compresses your data into a latent space (VAE), then learns to assemble new borrowers out of noise — the same idea behind image-generating AI.", pros: ["More stable, more predictable results", "Stronger on complex temporal structure", "+0.029 mean ROC-AUC across 62 datasets"], cons: "Longer training, more knobs", time: "≈ 11 min", icon: Sparkles, grad: "from-brand-2 to-brand" },
};

function shareFactor(s: number) {
  if (s <= 10) return 0.6 + 0.04 * s;
  if (s <= 30) return 1 - (s - 10) * 0.04;
  return 0.2 - (s - 30) * 0.12;
}

const steps = ["Bank data", "Validate", "Generator", "Train", "Model"];

export default function LucidDemo() {
  const [step, setStep] = useState(0);
  const [ds, setDs] = useState<DS | null>(null);
  const [engine, setEngine] = useState<Engine>("zedge");
  const [share, setShare] = useState(10);

  const result = useMemo(() => {
    if (!ds) return null;
    const lift = ds.lift[engine] * shareFactor(share);
    const gini = ds.gini + lift;
    const synth = Math.round((ds.rows * share) / (100 - share));
    return {
      base: { gini: ds.gini, auc: (ds.gini / 100 + 1) / 2, approval: 61.0 },
      next: { gini, auc: (gini / 100 + 1) / 2, approval: 61.0 + lift * 1.8 },
      lift,
      synth,
    };
  }, [ds, engine, share]);

  const reset = () => { setStep(0); setDs(null); setShare(10); setEngine("zedge"); };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 text-white shadow-2xl shadow-brand/20">
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-coral/80" /><span className="h-3 w-3 rounded-full bg-[#ffc857]" /><span className="h-3 w-3 rounded-full bg-lime/80" />
          <span className="ml-3 font-mono text-xs text-white/40">lucid.zypl.ai / Credit Scoring v1</span>
        </div>
        {step > 0 && <button onClick={reset} className="flex items-center gap-1 text-xs text-white/50 hover:text-white"><RotateCcw className="h-3.5 w-3.5" />Restart</button>}
      </div>

      {/* stepper */}
      <div className="flex gap-1 overflow-x-auto border-b border-white/10 px-5 py-4">
        {steps.map((s, i) => (
          <div key={s} className="flex shrink-0 items-center gap-2">
            <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition ${i < step ? "bg-lime text-ink" : i === step ? "bg-brand text-white" : "bg-white/10 text-white/40"}`}>
              {i < step ? "✓" : i + 1}
            </span>
            <span className={`text-sm font-medium ${i <= step ? "text-white" : "text-white/40"}`}>{s}</span>
            {i < steps.length - 1 && <span className="mx-2 h-px w-6 bg-white/15" />}
          </div>
        ))}
      </div>

      <div className="min-h-[520px] p-5 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" {...fade}>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Which bank portfolio do you want to score?</h3>
              <p className="mt-2 text-white/55">Sample anonymised datasets. In Lucid you upload .csv, .xlsx, .parquet (up to 300 MB) or connect your database.</p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {datasets.map((d) => (
                  <motion.button
                    key={d.id}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setDs(d); setStep(1); }}
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition hover:border-brand hover:bg-brand/10"
                  >
                    <d.icon className="h-7 w-7 text-brand-2" />
                    <p className="mt-5 font-display text-lg font-bold">{d.name}</p>
                    <p className="text-sm text-white/50">{d.note}</p>
                    <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-xs">
                      <span><span className="block text-white/40">rows</span>{d.rows.toLocaleString()}</span>
                      <span><span className="block text-white/40">cols</span>{d.cols}</span>
                      <span><span className="block text-white/40">NPL</span><span className="text-coral">{d.npl}%</span></span>
                    </div>
                    <span className="mt-5 flex items-center gap-1 text-sm font-semibold text-lime opacity-0 transition group-hover:opacity-100">Use this data <ArrowRight className="h-4 w-4" /></span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && ds && <ValidateStep key="s1" ds={ds} onNext={() => setStep(2)} />}

          {step === 2 && ds && (
            <motion.div key="s2" {...fade}>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Choose your synthetic data engine.</h3>
              <p className="mt-2 text-white/55">Both create realistic &ldquo;artificial&rdquo; borrowers so the model sees more of the rare cases. Pick one — or test both and compare.</p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {(Object.keys(engines) as Engine[]).map((k) => {
                  const e = engines[k];
                  const on = engine === k;
                  return (
                    <button key={k} onClick={() => setEngine(k)} className={`relative rounded-2xl border p-6 text-left transition ${on ? "border-brand bg-brand/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"}`}>
                      {on && <motion.span layoutId="eng" className="absolute inset-0 rounded-2xl ring-2 ring-brand" />}
                      <div className="flex items-center justify-between">
                        <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${e.grad} text-ink`}><e.icon className="h-5 w-5" /></span>
                        <span className="font-mono text-xs text-white/40">train {e.time}</span>
                      </div>
                      <p className="mt-4 font-display text-2xl font-bold">{e.name}</p>
                      <p className="text-sm text-brand-2">{e.tagline}</p>
                      <p className="mt-3 text-sm text-white/60">{e.how}</p>
                      <ul className="mt-4 space-y-1.5 text-sm">
                        {e.pros.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />{p}</li>)}
                        <li className="flex gap-2 text-white/50"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#ffc857]" />{e.cons}</li>
                      </ul>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="share" className="font-semibold">Share of synthetic data in training</label>
                  <span className="font-mono text-lg font-bold text-lime">{share}% <span className="text-sm text-white/40">≈ {result?.synth.toLocaleString()} rows</span></span>
                </div>
                <input id="share" type="range" min={5} max={40} step={1} value={share} onChange={(e) => setShare(+e.target.value)} className="mt-4 w-full" />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-white/40"><span>5%</span><span className="text-lime">sweet spot 5–10%</span><span>40%</span></div>
                <AnimatePresence>
                  {share > 30 && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-3 flex gap-2 text-sm text-[#ffc857]">
                      <AlertTriangle className="h-4 w-4 shrink-0" /> Above ~30% the model starts memorising synthetic borrowers. Lucid will warn you — so does our R&D.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex justify-end">
                <button onClick={() => setStep(3)} className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition hover:bg-white">
                  Generate & train model <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && ds && result && <TrainStep key="s3" ds={ds} engine={engine} synth={result.synth} onDone={() => setStep(4)} />}

          {step === 4 && ds && result && <ResultStep key="s4" ds={ds} engine={engine} share={share} r={result} onTweak={() => setStep(2)} />}
        </AnimatePresence>
      </div>
      <p className="border-t border-white/10 px-5 py-3 text-[11px] text-white/35">Illustrative simulation based on zypl R&D benchmark ranges. Real uplift depends on your portfolio and is always confirmed with out-of-time validation.</p>
    </div>
  );
}

const fade = { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -30 }, transition: { duration: 0.35 } };

function ValidateStep({ ds, onNext }: { ds: DS; onNext: () => void }) {
  const lines = [
    { t: `Loaded ${ds.rows.toLocaleString()} rows × ${ds.cols} columns`, ok: true },
    { t: "Detected types: 38 numeric · 21 categorical · 1 date", ok: true },
    { t: "2 empty columns flagged — suggested for removal", ok: false },
    { t: `Target: default_flag · NPL ${ds.npl}% → class imbalance detected`, ok: false },
    { t: `Split: out-of-time · train ${ds.period.split("–")[0]}–2024 · test 2025`, ok: true },
    { t: "Auto-encoding queued: Weighted WoE + Target Mean Encoding", ok: true },
  ];
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= lines.length) return;
    const t = setTimeout(() => setN((v) => v + 1), 450);
    return () => clearTimeout(t);
  }, [n, lines.length]);
  const done = n >= lines.length;
  return (
    <motion.div {...fade}>
      <div className="flex items-center gap-3">
        <Database className="h-6 w-6 text-brand-2" />
        <h3 className="font-display text-2xl font-bold sm:text-3xl">Validation report</h3>
      </div>
      <p className="mt-2 text-white/55">Lucid checks your data automatically. It suggests — you confirm. Nothing is deleted silently.</p>
      <div className="mt-6 space-y-2 rounded-2xl bg-black/40 p-5 font-mono text-sm">
        {lines.slice(0, n).map((l) => (
          <motion.p key={l.t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
            <span className={l.ok ? "text-lime" : "text-[#ffc857]"}>{l.ok ? "✓" : "!"}</span>
            <span className="text-white/80">{l.t}</span>
          </motion.p>
        ))}
        {!done && <p className="flex items-center gap-2 text-white/40"><Loader2 className="h-4 w-4 animate-spin" />checking…</p>}
      </div>
      <AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="rounded-2xl border border-coral/30 bg-coral/10 p-4 text-sm">
              <span className="font-semibold text-coral">Only {ds.npl}% of borrowers defaulted.</span>{" "}
              <span className="text-white/70">The model barely sees the cases that matter most. That’s exactly what synthetic data fixes.</span>
            </div>
            <button onClick={onNext} className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition hover:bg-white">
              Apply fixes <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TrainStep({ ds, engine, synth, onDone }: { ds: DS; engine: Engine; synth: number; onDone: () => void }) {
  const e = engines[engine];
  const logs = [
    engine === "zgan" ? "zGAN · generator ⇄ discriminator warm-up" : "zEDGE · VAE encoder → latent space",
    engine === "zgan" ? "zGAN · adversarial training, epoch 300/300" : "zEDGE · diffusion denoising, epoch 120/120",
    `Generating ${synth.toLocaleString()} synthetic borrowers (rare-event focus)`,
    "Quality check · Wasserstein & KS distance · privacy: ACCEPT",
    `Combining with ${ds.rows.toLocaleString()} real rows → prepared dataset`,
    "Training CatBoost · calibration ON · auto-tuning",
    "Out-of-time validation on 2025 vintage",
  ];
  const [p, setP] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setP((v) => Math.min(100, v + 1.4)), 60);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (p >= 100) { const t = setTimeout(onDone, 600); return () => clearTimeout(t); } }, [p, onDone]);
  const shown = Math.min(logs.length, Math.floor((p / 100) * logs.length) + 1);
  const curve = Array.from({ length: 40 }, (_, i) => {
    const x = (i / 39) * 100;
    const y = 85 - 65 * (1 - Math.exp(-i / 8)) + Math.sin(i * 1.7) * 3 * Math.exp(-i / 15);
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
  return (
    <motion.div {...fade}>
      <div className="flex items-center gap-3">
        <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${e.grad} text-ink`}><Cpu className="h-5 w-5" /></span>
        <div>
          <h3 className="font-display text-2xl font-bold">Training with {e.name}</h3>
          <p className="text-sm text-white/50">Simulated {e.time} run, compressed for the demo</p>
        </div>
        <span className="ml-auto font-display text-4xl font-bold text-lime">{Math.round(p)}%</span>
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div className="h-full bg-gradient-to-r from-brand via-brand-2 to-lime" style={{ width: `${p}%` }} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-black/40 p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-white/40">Training loss</p>
          <svg viewBox="0 0 100 90" className="mt-3 h-44 w-full" preserveAspectRatio="none">
            {[20, 40, 60, 80].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(255,255,255,.06)" strokeWidth="0.4" />)}
            <motion.path d={curve} fill="none" stroke="url(#tl)" strokeWidth="1.2" initial={{ pathLength: 0 }} animate={{ pathLength: p / 100 }} transition={{ duration: 0.1 }} />
            <defs><linearGradient id="tl" x1="0" x2="1"><stop offset="0" stopColor="#5b4bff" /><stop offset="1" stopColor="#10b981" /></linearGradient></defs>
          </svg>
        </div>
        <div className="space-y-2 rounded-2xl bg-black/40 p-5 font-mono text-sm">
          {logs.slice(0, shown).map((l, i) => (
            <motion.p key={l} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <span className={i < shown - 1 || p >= 100 ? "text-lime" : "text-brand-2"}>{i < shown - 1 || p >= 100 ? "✓" : "›"}</span>
              <span className={i < shown - 1 ? "text-white/60" : "text-white"}>{l}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ResultStep({ ds, engine, share, r, onTweak }: { ds: DS; engine: Engine; share: number; r: { base: { gini: number; auc: number; approval: number }; next: { gini: number; auc: number; approval: number }; lift: number }; onTweak: () => void }) {
  const [deployed, setDeployed] = useState(false);
  const [exported, setExported] = useState(false);
  const good = r.lift > 0.3;
  const bad = r.lift < 0;
  const metrics = [
    { k: "Gini", a: r.base.gini.toFixed(1), b: r.next.gini.toFixed(1), d: (r.next.gini - r.base.gini).toFixed(1) + " pp" },
    { k: "ROC-AUC", a: r.base.auc.toFixed(3), b: r.next.auc.toFixed(3), d: (r.next.auc - r.base.auc >= 0 ? "+" : "") + (r.next.auc - r.base.auc).toFixed(3) },
    { k: "Approval rate at same risk", a: r.base.approval.toFixed(1) + "%", b: r.next.approval.toFixed(1) + "%", d: (r.next.approval - r.base.approval).toFixed(1) + " pp" },
  ];
  return (
    <motion.div {...fade}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-white/40">{ds.name} · {engines[engine].name} · {share}% synthetic</p>
          <h3 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
            {bad ? "Too much synthetic — the model got worse." : good ? "Your challenger model beats the baseline." : "A small, honest improvement."}
          </h3>
        </div>
        <span className={`rounded-full px-4 py-2 font-display text-2xl font-bold ${bad ? "bg-coral/15 text-coral" : "bg-lime/15 text-lime"}`}>
          {r.lift >= 0 ? "+" : ""}{r.lift.toFixed(1)} Gini
        </span>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {metrics.map((m, i) => (
          <motion.div key={m.k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm text-white/50">{m.k}</p>
            <div className="mt-3 flex items-end gap-3">
              <span className="font-display text-3xl font-bold">{m.b}</span>
              <span className="pb-1 text-sm text-white/40 line-through">{m.a}</span>
            </div>
            <p className={`mt-1 font-mono text-sm ${m.d.startsWith("-") ? "text-coral" : "text-lime"}`}>{m.d.startsWith("-") ? "" : "+"}{m.d.replace(/^\+/, "")}</p>
            <div className="mt-4 space-y-1.5">
              <Bar label="baseline" v={parseFloat(m.a)} max={Math.max(parseFloat(m.a), parseFloat(m.b))} floor={Math.min(parseFloat(m.a), parseFloat(m.b)) * 0.9} c="bg-white/25" />
              <Bar label="lucid" v={parseFloat(m.b)} max={Math.max(parseFloat(m.a), parseFloat(m.b))} floor={Math.min(parseFloat(m.a), parseFloat(m.b)) * 0.9} c={m.d.startsWith("-") ? "bg-coral" : "bg-gradient-to-r from-brand to-lime"} />
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 text-sm text-white/55">
        {bad ? "Lower the synthetic share to 5–10% — that’s where our R&D sees gains hold up on future data." : "Next step in real life: 8+ weeks of shadow scoring next to your current model before anything goes live."}
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-black/40 p-5">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Deployment API</p>
            {deployed && <span className="flex items-center gap-1 text-xs text-lime"><span className="h-2 w-2 animate-pulse rounded-full bg-lime" />live</span>}
          </div>
          {deployed ? (
            <motion.pre initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 overflow-x-auto text-xs leading-relaxed text-white/80">
{`POST /v1/models/credit-scoring-v1/predict
{ "age": 34, "income": 1450, "dti": 0.31,
  "history_months": 7, "region": "north" }

→ 200 OK  ·  142 ms
{ "pd": 0.024, "score": 742, "decision": "approve",
  "reasons": ["stable income", "low DTI"] }`}
            </motion.pre>
          ) : (
            <p className="mt-3 text-sm text-white/50">One click turns the model into a secure REST endpoint with a request validator.</p>
          )}
          <button onClick={() => setDeployed(true)} disabled={deployed || bad} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-lime disabled:opacity-40">
            {deployed ? <><Copy className="h-4 w-4" />Endpoint ready</> : <><Rocket className="h-4 w-4" />Deploy</>}
          </button>
        </div>
        <div className="flex flex-col rounded-2xl bg-black/40 p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-white/40">Decisioning</p>
          <p className="mt-3 text-sm text-white/60">Export to zypl.admin to set thresholds, stop-factors and dashboards — no configuration needed on the other side.</p>
          <AnimatePresence>
            {exported && (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-center gap-2 text-sm text-lime"><ShieldCheck className="h-4 w-4" />Installed in zypl.admin · monitoring enabled</motion.p>
            )}
          </AnimatePresence>
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            <button onClick={() => setExported(true)} disabled={exported || bad} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold transition hover:bg-brand-2 disabled:opacity-40">Export to zypl.admin</button>
            <button onClick={onTweak} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition hover:border-white">Try {engine === "zgan" ? "zEDGE" : "zGAN"} / other share</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Bar({ label, v, max, c, floor }: { label: string; v: number; max: number; c: string; floor: number }) {
  const pct = Math.max(6, ((v - floor) / (max - floor)) * 100);
  return (
    <div className="flex items-center gap-2">
      <span className="w-14 font-mono text-[10px] text-white/40">{label}</span>
      <div className="h-1.5 flex-1 rounded-full bg-white/5">
        <motion.div className={`h-full rounded-full ${c}`} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: 0.3 }} />
      </div>
    </div>
  );
}
