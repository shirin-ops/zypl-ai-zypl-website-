import type { Metadata } from "next";
import { Upload, ScanSearch, Wand2, Sparkles, BrainCircuit, Rocket, LineChart, Layers, Lock, Timer } from "lucide-react";
import LucidDemo from "@/components/LucidDemo";
import AgentChat from "@/components/AgentChat";
import LucidHowItWorks from "@/components/LucidHowItWorks";
import { Button, CTABand, Eyebrow, FAQ, PageHero, Reveal, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Lucid — no-code AutoML for financial institutions", description: "Upload bank data, enrich it with zGAN or zEDGE synthetic data, train, validate and deploy scoring models without writing code." };

const pipeline = [
  { icon: Upload, t: "Upload", d: "CSV, Excel, Parquet up to 300 MB — or a direct database connector." },
  { icon: ScanSearch, t: "Validate & explore", d: "Automatic validation report, EDA with anomaly highlights, single-feature analysis." },
  { icon: Wand2, t: "Prepare", d: "One shared preprocessing for every model: WoE, target-mean encoding, lags, seasonality, macro data." },
  { icon: Sparkles, t: "Generate", d: "Optional: enrich the sample with zGAN or zEDGE synthetic borrowers." },
  { icon: BrainCircuit, t: "Train", d: "CatBoost and more, with calibration and automatic hyper-parameter tuning." },
  { icon: Rocket, t: "Deploy & monitor", d: "One-click REST API, bulk predictions, export to zypl.admin, drift monitoring." },
];

const specs = [
  ["Task types", "Classification · regression · clustering"],
  ["Data in", ".csv · .xlsx · .xls · .parquet (≤ 300 MB) · DB connector"],
  ["Validation", "Out-of-sample or out-of-time split, custom cut-off date"],
  ["Encoding", "Weighted WoE · Target Mean Encoding · FeatureTools"],
  ["Feature selection", "Manual · F-test · feature importance · SFA"],
  ["Metrics", "AUC · Gini · F1 · PR-AUC · approval rate · real vs model NPL"],
  ["Explainability", "SHAP per decision · reproducible configs · full history"],
  ["Deployment", "REST endpoint + validator · on-prem or cloud · no GPU needed to score"],
  ["Architecture", "FastAPI · PostgreSQL · Redis · containerised"],
];

const faq = [
  { q: "Do I need data scientists to use Lucid?", a: "No. Lucid is built so a risk analyst can go from raw file to deployed model. Data scientists still love it — every step is configurable, reproducible and logged." },
  { q: "zGAN or zEDGE — which should I pick?", a: "zGAN is faster and especially strong at rare events like fraud and defaults. zEDGE (diffusion + VAE) is more stable and predictable on complex, temporal data. Our advice: run both inside Lucid and compare their reports — it takes a few clicks." },
  { q: "How much synthetic data should I add?", a: "Our R&D across 15 bank portfolios shows the sweet spot is a small share — 5–10%. Above ~30% quality drops almost everywhere, so Lucid warns you. And we always confirm gains on a future, out-of-time period." },
  { q: "What if we’re launching a product with no history at all?", a: "Use the Zero-shot node: describe the application fields and the product, and Lucid builds a scorecard from expert credit-risk knowledge. Once real repayments come in, it switches to a classic model trained on your own data." },
  { q: "Where does our data live?", a: "Wherever you want. Lucid runs on-prem or in your private cloud. Synthetic data is used only for training — it never enters production decisions." },
];

export default function LucidPage() {
  return (
    <>
      <PageHero eyebrow="Lucid · no-code AutoML" title="Your scoring team, in one platform." sub="Lucid turns bank data into deployed, explainable models — with synthetic data from zGAN or zEDGE built in. No code. No months-long projects.">
        <Reveal delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#demo" variant="light">Try the live demo</Button>
            <Button href="/contact" variant="ghostDark">Book a walkthrough</Button>
          </div>
        </Reveal>
        <Reveal delay={0.6}>
          <div className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[["Days", "not months, to a validated model"], ["0", "lines of code required"], ["1 click", "from model to live API"]].map(([v, l]) => (
              <div key={l}><p className="font-display text-3xl font-bold sm:text-4xl">{v}</p><p className="mt-1 text-sm text-white/55">{l}</p></div>
            ))}
          </div>
        </Reveal>
      </PageHero>

      {/* HOW IT WORKS — animated explainer */}
      <section id="how" className="relative scroll-mt-20 overflow-hidden bg-ink py-24">
        <div className="absolute left-1/2 top-1/3 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[#0f6b70]/30 blur-[160px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-3xl text-white">
            <Reveal><Eyebrow dark>How Lucid works</Eyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="font-display mt-4 text-4xl font-bold leading-[1.02] sm:text-6xl">One engine per run. <span style={{ color: "#3fe0e8" }}>Your choice.</span></h2></Reveal>
            <Reveal delay={0.2}><p className="mt-4 text-lg text-white/60">zGAN and zEDGE don’t work together — you choose one to enrich your data, and Lucid turns the result into a working scoring model.</p></Reveal>
          </div>
          <Reveal delay={0.15}><LucidHowItWorks /></Reveal>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className="scroll-mt-20 bg-ink pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center text-white">
            <Reveal><Eyebrow dark>Live demo</Eyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl font-bold leading-[1.02] sm:text-6xl">From bank data to a model in five steps.</h2></Reveal>
            <Reveal delay={0.2}><p className="mx-auto mt-4 max-w-xl text-lg text-white/60">Choose a portfolio, pick zGAN or zEDGE, and watch Lucid build your challenger model.</p></Reveal>
          </div>
          <Reveal delay={0.2}><LucidDemo /></Reveal>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="How it works" title={<>Every step of the model lifecycle. <span className="text-muted">One place.</span></>} sub="Lucid automates the routine. Responsibility for data, assumptions and interpretation stays with you — it suggests, you confirm." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pipeline.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <div className="group h-full rounded-3xl border border-line p-7 transition hover:border-brand hover:shadow-xl hover:shadow-brand/10">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-paper transition group-hover:bg-brand group-hover:text-white"><p.icon className="h-6 w-6" /></span>
                  <span className="font-display text-5xl font-bold text-line">0{i + 1}</span>
                </div>
                <p className="mt-6 font-display text-2xl font-bold">{p.t}</p>
                <p className="mt-2 text-muted">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AGENT */}
      <section className="bg-paper py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Lucid Agent" title="Just tell it what you need." sub="The AI agent runs the whole pipeline in plain language — data, preprocessing, synthetic data, training, leakage and overfitting checks, deployment." />
            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5"><p className="font-semibold">Interactive</p><p className="mt-1 text-sm text-muted">Proposes each configuration and waits for approve / edit / reject.</p></div>
                <div className="rounded-2xl bg-white p-5"><p className="font-semibold">Autonomous</p><p className="mt-1 text-sm text-muted">After the first confirmation, it picks features, models and parameters itself.</p></div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><AgentChat /></Reveal>
        </div>
      </section>

      {/* ZERO SHOT + BENTO */}
      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Built for real lending" title="Features that sound small until you need them." />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-10">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand blur-[100px]" />
              <Timer className="relative h-8 w-8 text-lime" />
              <p className="relative mt-8 font-display text-3xl font-bold sm:text-4xl">Zero-shot: scoring from day one.</p>
              <p className="relative mt-3 max-w-lg text-white/65">Launching a new credit product with no repayment history? Describe the application fields and the product, and AI builds a scorecard from expert credit-risk knowledge. Approve it, and it scores like any other model — until your own data takes over.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl bg-gradient-to-br from-brand to-brand-2 p-8 text-white">
              <Layers className="h-8 w-8" />
              <p className="mt-8 font-display text-2xl font-bold">Fair comparisons, always.</p>
              <p className="mt-2 text-white/80">One prepared dataset feeds every algorithm, so no model wins because of different preprocessing.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="h-full rounded-3xl border border-line p-8">
              <LineChart className="h-8 w-8 text-brand" />
              <p className="mt-8 font-display text-2xl font-bold">Macro-aware.</p>
              <p className="mt-2 text-muted">Plug in macroeconomic indicators and seasonal features — because people fall behind more in winter than in summer.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="h-full rounded-3xl border border-line p-8">
              <Lock className="h-8 w-8 text-brand" />
              <p className="mt-8 font-display text-2xl font-bold">Governed by design.</p>
              <p className="mt-2 max-w-xl text-muted">Projects keep data agreements, usage restrictions and the full history of every action. Configurations are versioned and reproducible — exactly what your model-risk team will ask for.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SPECS */}
      <section className="bg-ink py-28 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading dark eyebrow="Under the hood" title="Technical specs." sub="For the data scientists and engineers in the room." />
          <Reveal delay={0.1}>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {specs.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
                  <dt className="text-sm text-white/45">{k}</dt>
                  <dd className="font-mono text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-28 sm:px-6">
        <SectionHeading center eyebrow="FAQ" title="Questions, answered." />
        <Reveal delay={0.1} className="mt-12"><FAQ items={faq} /></Reveal>
      </section>

      <CTABand title="Bring your data. Leave with a model." />
    </>
  );
}
