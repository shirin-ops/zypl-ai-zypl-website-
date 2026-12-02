"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Database, Workflow, Server, LayoutDashboard, Landmark, ArrowRight } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import { usePrefs } from "./Prefs";

/* ---------- Architecture: data → Lucid → REST → zypl.admin → LOS ---------- */
const nodes = [
  { i: Database, t: "Data sources", items: ["CSV · XLSX · XLS · Parquet (≤ 300 MB)", "DB connector", "Macro indicators (optional)"] },
  { i: Workflow, t: "Lucid", items: ["Validation report · EDA · SFA", "WoE / TME encoding · FeatureTools", "zGAN | zEDGE augmentation", "CatBoost · calibration · tuning", "OOS / OOT validation"] },
  { i: Server, t: "Model serving", items: ["REST endpoint + request validator", "Bulk prediction", "Versioned, reproducible configs"] },
  { i: LayoutDashboard, t: "zypl.admin", items: ["Thresholds · stop-factors · rules", "SHAP reasons + AI comment", "Drift monitoring · audit log · RBAC"] },
  { i: Landmark, t: "Your systems", items: ["LOS / core banking over API", "On-prem or private cloud", "Exports: Excel · PDF"] },
];

export function TechArchitecture({ dark = false }: { dark?: boolean }) {
  return (
    <div>
      <SectionHeading dark={dark} eyebrow="Architecture" title="How the pieces connect." sub="One pipeline from raw tables to a decision returned to your loan-origination system." />
      <div className="mt-12 grid gap-3 lg:grid-cols-5">
        {nodes.map((n, i) => (
          <Reveal key={n.t} delay={i * 0.06} className="relative">
            <div className={`h-full rounded-2xl border p-5 ${dark ? "border-white/10 bg-white/[0.04] text-white" : "border-line bg-white"}`}>
              <div className="flex items-center gap-2">
                <span className={`grid h-9 w-9 place-items-center rounded-xl ${dark ? "bg-brand-2/20 text-brand-2" : "bg-brand/10 text-brand"}`}><n.i className="h-4 w-4" /></span>
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <p className="mt-4 font-display text-lg font-bold">{n.t}</p>
              <ul className="mt-3 space-y-1.5 font-mono text-[12px] leading-snug">
                {n.items.map((it) => <li key={it} className={dark ? "text-white/65" : "text-muted"}>{it}</li>)}
              </ul>
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight className={`absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 lg:block ${dark ? "text-brand-2" : "text-brand"}`} />
            )}
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className={`mt-6 font-mono text-xs ${dark ? "text-white/50" : "text-muted"}`}>Stack: FastAPI · PostgreSQL · Redis · containerised · no GPU required for scoring · ISO/IEC 27001:2022</p>
      </Reveal>
    </div>
  );
}

/* ---------- Request / response sample ---------- */
export function CodeSample({ title, request, response, note }: { title: string; request: string; response: string; note?: string }) {
  const [tab, setTab] = useState<"req" | "res">("req");
  const { t } = usePrefs();
  return (
    <div className="keep-light overflow-hidden rounded-3xl border border-white/10 bg-[#05090a] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="font-mono text-xs text-white/50">{title}</span>
        <div className="flex rounded-full bg-white/5 p-0.5 text-xs font-semibold" data-no-i18n>
          {(["req", "res"] as const).map((k) => (
            <button key={k} onClick={() => setTab(k)} className={`relative rounded-full px-3 py-1 ${tab === k ? "text-ink" : "text-white/60"}`}>
              {tab === k && <motion.span layoutId={`cs-${title}`} className="absolute inset-0 rounded-full bg-brand-2" />}
              <span className="relative">{k === "req" ? t("Request") : t("Response")}</span>
            </button>
          ))}
        </div>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-white/85"><code>{tab === "req" ? request : response}</code></pre>
      {note && <p className="border-t border-white/10 px-5 py-3 text-xs text-white/45">{note}</p>}
    </div>
  );
}

/* ---------- Spec table ---------- */
export function SpecTable({ rows, dark = true }: { rows: [string, string][]; dark?: boolean }) {
  return (
    <dl className={`divide-y border-y ${dark ? "divide-white/10 border-white/10" : "divide-line border-line"}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr]">
          <dt className={`text-sm ${dark ? "text-white/45" : "text-muted"}`}>{k}</dt>
          <dd className="font-mono text-sm">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
