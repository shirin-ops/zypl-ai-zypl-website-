"use client";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, HelpCircle, FileDown } from "lucide-react";
import { usePrefs } from "./Prefs";

const base = -3.1;
export default function DecisionSimulator() {
  const { t } = usePrefs();
  const [income, setIncome] = useState(1400);
  const [dti, setDti] = useState(30);
  const [hist, setHist] = useState(18);
  const [age, setAge] = useState(32);
  const [late, setLate] = useState(0);
  const [cut, setCut] = useState(6);

  const r = useMemo(() => {
    const c = [
      { k: "Monthly income", v: -0.55 * Math.log(income / 1000) },
      { k: "Debt-to-income", v: 0.045 * (dti - 30) },
      { k: "Credit history", v: -0.018 * (hist - 18) },
      { k: "Age", v: -0.012 * (age - 32) },
      { k: "Past delinquencies", v: 0.85 * late },
    ];
    const logit = base + c.reduce((s, x) => s + x.v, 0);
    const pd = 1 / (1 + Math.exp(-logit));
    const score = Math.round(300 + (1 - Math.min(pd * 4, 1)) * 550);
    const stop = age < 21 ? "Stop-factor: applicant under 21" : null;
    const decision = stop ? "decline" : pd * 100 <= cut ? "approve" : pd * 100 <= cut * 1.6 ? "review" : "decline";
    return { c, pd, score, decision, stop };
  }, [income, dti, hist, age, late, cut]);

  const maxAbs = Math.max(0.6, ...r.c.map((x) => Math.abs(x.v)));
  const D = {
    approve: { t: "Approved", c: "bg-lime text-ink", i: CheckCircle2 },
    review: { t: "Manual review", c: "bg-[#ffc857] text-ink", i: HelpCircle },
    decline: { t: "Declined", c: "bg-coral text-white", i: XCircle },
  }[r.decision as "approve" | "review" | "decline"];

  const sliders = [
    { k: "Monthly income", v: income, set: setIncome, min: 200, max: 6000, step: 50, f: (x: number) => `$${x.toLocaleString()}` },
    { k: "Debt-to-income", v: dti, set: setDti, min: 0, max: 80, step: 1, f: (x: number) => `${x}%` },
    { k: "Credit history", v: hist, set: setHist, min: 0, max: 120, step: 1, f: (x: number) => `${x} ${t("mo")}` },
    { k: "Age", v: age, set: setAge, min: 18, max: 70, step: 1, f: (x: number) => `${x}` },
    { k: "Past delinquencies", v: late, set: setLate, min: 0, max: 3, step: 1, f: (x: number) => `${x}` },
  ];

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-2xl shadow-ink/10 lg:grid-cols-[1fr_1.15fr]">
      <div className="border-b border-line bg-paper p-6 sm:p-8 lg:border-b-0 lg:border-r">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">New application</p>
        <div className="mt-6 space-y-6">
          {sliders.map((s) => (
            <div key={s.k}>
              <div className="flex justify-between text-sm"><label className="font-medium">{s.k}</label><span className="font-mono font-semibold">{s.f(s.v)}</span></div>
              <input type="range" aria-label={s.k} min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(+e.target.value)} className="mt-2 w-full" />
            </div>
          ))}
          <div className="rounded-2xl border border-dashed border-brand/40 bg-white p-4">
            <div className="flex justify-between text-sm"><label className="font-semibold text-brand">Model setting · PD cut-off</label><span className="font-mono font-semibold text-brand">{cut}%</span></div>
            <input type="range" aria-label="PD cut-off" min={2} max={15} step={0.5} value={cut} onChange={(e) => setCut(+e.target.value)} className="mt-2 w-full" />
            <p className="mt-1 text-xs text-muted">Risk teams change thresholds themselves — no tickets to IT.</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Application result</p>
            <motion.p key={r.score} initial={{ scale: 0.9, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className="font-display mt-2 text-7xl font-bold">{r.score}</motion.p>
            <p className="text-sm text-muted">Probability of default <span className="font-mono font-semibold text-ink">{(r.pd * 100).toFixed(1)}%</span></p>
          </div>
          <motion.span key={r.decision} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`flex items-center gap-2 rounded-full px-4 py-2 font-semibold ${D.c}`}>
            <D.i className="h-5 w-5" />{D.t}
          </motion.span>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-gradient-to-r from-coral via-[#ffc857] to-lime">
          <motion.div className="h-full w-1 bg-ink" animate={{ marginLeft: `${((r.score - 300) / 550) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted"><span>300</span><span>850</span></div>

        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">Why? · SHAP contributions</p>
        <div className="mt-4 space-y-3">
          {r.c.map((x) => {
            const w = (Math.abs(x.v) / maxAbs) * 50;
            const risk = x.v > 0;
            return (
              <div key={x.k} className="grid grid-cols-[170px_1fr] items-center gap-3 text-sm">
                <span className="truncate text-muted">{x.k}</span>
                <div className="relative h-6">
                  <span className="absolute left-1/2 top-0 h-full w-px bg-line" />
                  <motion.span
                    className={`absolute top-1 h-4 rounded ${risk ? "bg-coral" : "bg-brand"}`}
                    animate={{ width: `${w}%`, left: risk ? "50%" : `${50 - w}%` }}
                    transition={{ type: "spring", stiffness: 140, damping: 20 }}
                  />
                </div>
              </div>
            );
          })}
          <div className="flex justify-between pl-[182px] text-[11px] text-muted"><span>← lowers risk</span><span>raises risk →</span></div>
        </div>

        <div className="mt-6 rounded-2xl bg-paper p-4 text-sm">
          <span className="font-semibold">AI comment: </span>
          {r.stop ? r.stop + ". Application auto-declined by business rule." :
            r.decision === "approve" ? "Stable profile. Income and repayment history outweigh current debt load." :
            r.decision === "review" ? "Borderline case. Recommend verifying income documents before a final decision." :
            "Risk above appetite, driven mainly by " + [...r.c].sort((a, b) => b.v - a.v)[0].k.toLowerCase() + "."}
        </div>
        <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"><FileDown className="h-4 w-4" />Export as PDF</button>
      </div>
    </div>
  );
}
