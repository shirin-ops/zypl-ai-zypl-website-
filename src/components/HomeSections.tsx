"use client";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { RND_LABS_URL } from "@/lib/links";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Building2, Landmark, Rocket, Sparkles, Brain, Workflow, LayoutDashboard, ShieldCheck, Coins, Siren, FileSpreadsheet, ArrowRight } from "lucide-react";

const audiences = [
  {
    key: "banks", label: "For banks", icon: Landmark,
    title: "A challenger model that has to earn its place.",
    body: "zypl runs next to your current scorecard, in shadow mode, and goes live only after beating it on Gini, AUC, approvals or risk. No rip-and-replace of your core or loan-origination system.",
    points: ["Champion / challenger from day one", "On-prem or in your private cloud", "SHAP reason codes for every decision"],
    metric: { v: "Up to 30%", l: "fewer non-performing loans" },
  },
  {
    key: "lenders", label: "For lenders & fintechs", icon: Rocket,
    title: "Launch new products before you have the data.",
    body: "New book, new segment, new country? Synthetic data and our zero-shot scoring give you a working model from application #1 — then it learns from your own repayments as they arrive.",
    points: ["Zero-shot scoring for new products", "Thin-file and BNPL ready", "API live in days, not quarters"],
    metric: { v: "20–30%", l: "higher approvals for thin-file borrowers" },
  },
  {
    key: "gov", label: "For governments", icon: Building2,
    title: "Sovereign AI, deployed where your data lives.",
    body: "From e-government to treasury and labour, Lucid powers sector AI systems that stay inside national infrastructure — with governance, audit trails and local-language support built in.",
    points: ["Sovereign, on-prem deployment", "Full audit log of every action", "Russian, English and Arabic UI"],
    metric: { v: "5", l: "public sectors served: e-gov, labour, economy, treasury, health" },
  },
];

export function AudienceTabs() {
  const [a, setA] = useState(0);
  const cur = audiences[a];
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {audiences.map((x, i) => (
          <button key={x.key} onClick={() => setA(i)} className={`relative flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${a === i ? "text-white" : "bg-paper hover:bg-line"}`}>
            {a === i && <motion.span layoutId="aud" className="pill-on absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <x.icon className="relative h-4 w-4" />
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={cur.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{cur.title}</h3>
            <p className="mt-4 max-w-xl text-lg text-muted">{cur.body}</p>
            <ul className="mt-6 space-y-3">
              {cur.points.map((p) => (
                <li key={p} className="flex items-center gap-3 font-medium"><span className="h-2 w-2 rounded-full bg-brand" />{p}</li>
              ))}
            </ul>
          </div>
          <div className="relative flex flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-2 p-8 text-white">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <cur.icon className="absolute right-6 top-6 h-24 w-24 text-white/15" />
            <p className="relative font-display text-6xl font-bold">{cur.metric.v}</p>
            <p className="relative mt-2 text-white/80">{cur.metric.l}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const stack = [
  { name: "zGAN + zEDGE", role: "Generate", desc: "Synthetic data engines that create realistic rare events — defaults, fraud, crises — your history barely contains.", icon: Sparkles, href: "/products/synthetic-data", color: "from-lime to-brand-2" },
  { name: "zypl Foundation", role: "Pretrain", desc: "A credit-native foundation model pretrained only on synthetic data. Scores from the very first application.", icon: Brain, href: RND_LABS_URL, color: "from-brand-2 to-brand" },
  { name: "Lucid", role: "Build", desc: "No-code AutoML with an AI agent: upload data, generate synthetic rows, train, validate and deploy.", icon: Workflow, href: "/products/lucid", color: "from-brand to-[#3d8587]" },
  { name: "zypl.admin", role: "Decide", desc: "Real-time decisioning: thresholds, stop-factors, dashboards, monitoring and audit across the loan lifecycle.", icon: LayoutDashboard, href: "/products/zadmin", color: "from-[#3d8587] to-coral" },
];

export function StackFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative">
      <div className="absolute left-0 right-0 top-[2.25rem] hidden h-0.5 bg-white/10 lg:block">
        <motion.div style={{ width: w }} className="h-full bg-gradient-to-r from-lime via-brand-2 to-brand" />
      </div>
      <div className="grid gap-5 lg:grid-cols-4">
        {stack.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.12, duration: 0.6 }}>
            <Link href={s.href} className="group relative block h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]">
              <span className={`relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-ink`}>
                <s.icon className="h-6 w-6" />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-white/40">0{i + 1} · {s.role}</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">{s.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{s.desc}</p>
              <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-white/30 transition group-hover:text-lime" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const cases = [
  { title: "Credit scoring", icon: Coins, stat: "20–30%", statL: "more approvals for thin-file borrowers", body: "Probability-of-default models that see past thin files and short histories." },
  { title: "Fraud detection", icon: Siren, stat: "99% / 92%", statL: "fraud specificity / precision", body: "We upsample your rare fraud cases so models learn patterns they’ve barely seen." },
  { title: "Collections", icon: ShieldCheck, stat: "+25%", statL: "repayments", body: "Predict who will repay, who needs a nudge, and the strategy that works for each." },
  { title: "IFRS 9 provisioning", icon: FileSpreadsheet, stat: "PD · LGD · EAD", statL: "under IFRS 9 or GAAP", body: "Stress-test provisions against economic scenarios your data never recorded." },
];

export function UseCases() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cases.map((c, i) => (
        <motion.div
          key={c.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -6 }}
          className="group flex flex-col rounded-3xl bg-paper p-6 transition-colors hover:bg-ink hover:text-white"
        >
          <c.icon className="h-7 w-7 text-brand transition group-hover:text-lime" />
          <p className="mt-8 font-display text-2xl font-bold">{c.title}</p>
          <p className="mt-2 text-sm text-muted transition group-hover:text-white/60">{c.body}</p>
          <div className="mt-auto pt-8">
            <p className="font-display text-3xl font-bold text-brand transition group-hover:text-lime">{c.stat}</p>
            <p className="text-xs text-muted transition group-hover:text-white/60">{c.statL}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const pocTech = [
  { w: "Week 1", t: "Data & target", d: "Schema mapping, target definition (e.g. 90+ DPD), out-of-time cut-off, baseline metrics." },
  { w: "Week 2", t: "Generate & train", d: "zGAN or zEDGE trained on your sample; challenger models with calibration and tuning." },
  { w: "Weeks 3–4", t: "OOT validation", d: "Gini, AUC, PR-AUC, PSI and approval at fixed risk vs your current model." },
  { w: "Then", t: "Shadow mode", d: "8+ weeks scoring live traffic in parallel before any decision is switched." },
];

const poc = [
  { w: "Week 1", t: "Kick-off", d: "NDA, anonymised data transfer, agreed Gini and approval targets." },
  { w: "Week 2", t: "Generate & train", d: "zGAN / zEDGE enrich your sample; Lucid trains challenger models." },
  { w: "Weeks 3–4", t: "Validate", d: "Out-of-time validation against your current model, on your data." },
  { w: "Then", t: "Go live", d: "8+ weeks of shadow scoring, your model-risk sign-off, then production." },
];

export function PocTimeline({ tech = false }: { tech?: boolean }) {
  const list = tech ? pocTech : poc;
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {list.map((p, i) => (
        <motion.div key={p.w} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="relative rounded-3xl border border-line p-6">
          <span className="font-display text-sm font-bold text-brand">{p.w}</span>
          <p className="mt-3 font-display text-xl font-bold">{p.t}</p>
          <p className="mt-2 text-sm text-muted">{p.d}</p>
          {i < list.length - 1 && <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-ink text-xs text-white md:grid">→</span>}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Expanding-card accordion for the stack (hover to expand) ---------- */
const stackScenes = ["wave", "dist", "pipeline", "hub"] as const;

export function StackAccordion() {
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting && !reduce);
      el.querySelectorAll("video").forEach((v) => (e.isIntersecting && !reduce ? v.play().catch(() => {}) : v.pause()));
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className="flex flex-col gap-3 md:h-[520px] md:flex-row">
      {stack.map((s, i) => {
        const on = active === i;
        const scene = stackScenes[i];
        return (
          <Link
            key={s.name}
            href={s.href}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={`group relative min-h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-[#05090a] transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-h-0 ${on ? "border-brand-2/60 md:flex-[3.2]" : "md:flex-1"}`}
          >
            {/* scene: still frame as poster, every card animates while the section is on screen */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/video/${scene}.jpg`} alt="" className={`absolute inset-0 h-full w-full object-cover contrast-[1.12] saturate-[1.3] transition duration-700 ${on ? "scale-105 brightness-110" : "scale-100 brightness-95"}`} />
            {visible && (
              <video
                src={`/video/${scene}.mp4`}
                poster={`/video/${scene}.jpg`}
                autoPlay
                muted
                loop
                playsInline
                className={`absolute inset-0 h-full w-full object-cover contrast-[1.12] saturate-[1.3] transition duration-700 ${on ? "scale-105 brightness-110" : "scale-100 brightness-95"}`}
              />
            )}
            <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#05090a]/95 via-[#05090a]/55 to-transparent" />

            <span className={`absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-ink`}>
              <s.icon className="h-5 w-5" />
            </span>
            <ArrowUpRight className={`absolute right-5 top-5 h-5 w-5 transition ${on ? "text-brand-2" : "text-white/40"}`} />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/50">0{i + 1} · {s.role}</p>
              <p className={`mt-1 font-display font-bold text-white transition-all duration-500 ${on ? "text-3xl sm:text-4xl" : "text-xl md:[writing-mode:horizontal-tb]"}`}>{s.name}</p>
              <div className={`grid transition-all duration-700 ${on ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 max-md:mt-3 max-md:grid-rows-[1fr] max-md:opacity-100"}`}>
                <div className="overflow-hidden">
                  <p className="max-w-md text-sm leading-relaxed text-white/75">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-2">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
