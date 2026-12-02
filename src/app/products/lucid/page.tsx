import type { Metadata } from "next";
import { Upload, ScanSearch, Wand2, Sparkles, BrainCircuit, Rocket, LineChart, Layers, Lock, Timer } from "lucide-react";
import AgentChat from "@/components/AgentChat";
import LucidHowItWorks from "@/components/LucidHowItWorks";
import { Button, CTABand, Eyebrow, FAQ, PageHero, Reveal, SectionHeading } from "@/components/ui";
import SceneBg from "@/components/SceneBg";
import { Aud, ForTech } from "@/components/Prefs";
import { CodeSample, SpecTable } from "@/components/TechBlocks";

export const metadata: Metadata = { title: "Lucid — no-code AutoML for financial institutions", description: "Upload bank data, enrich it with zGAN or zEDGE synthetic data, train, validate and deploy scoring models without writing code." };

const pipeline = [
  { icon: Upload, t: "Upload", d: "CSV, Excel, Parquet up to 300 MB — or a direct database connector." },
  { icon: ScanSearch, t: "Validate & explore", d: "Automatic validation report, EDA with anomaly highlights, single-feature analysis." },
  { icon: Wand2, t: "Prepare", d: "One shared preprocessing for every model: WoE, target-mean encoding, lags, seasonality, macro data." },
  { icon: Sparkles, t: "Generate", d: "Optional: enrich the sample with zGAN or zEDGE synthetic borrowers." },
  { icon: BrainCircuit, t: "Train", d: "CatBoost and more, with calibration and automatic hyper-parameter tuning." },
  { icon: Rocket, t: "Deploy & monitor", d: "One-click REST API, bulk predictions, export to zypl.admin, drift monitoring." },
];

const faq = [
  { q: "Do I need data scientists to use Lucid?", a: "No. Lucid is built so a risk analyst can go from raw file to deployed model. Data scientists still love it — every step is configurable, reproducible and logged." },
  { q: "zGAN or zEDGE — which should I pick?", a: "zGAN is faster and especially strong at rare events like fraud and defaults. zEDGE (diffusion + VAE) is more stable and predictable on complex, temporal data. Our advice: run both inside Lucid and compare their reports — it takes a few clicks." },
  { q: "How much synthetic data should I add?", a: "Our R&D across 15 bank portfolios shows the sweet spot is a small share — 5–10%. Above ~30% quality drops almost everywhere, so Lucid warns you. And we always confirm gains on a future, out-of-time period." },
  { q: "What if we’re launching a product with no history at all?", a: "Use the Zero-shot node: describe the application fields and the product, and Lucid builds a scorecard from expert credit-risk knowledge. Once real repayments come in, it switches to a classic model trained on your own data." },
  { q: "Where does our data live?", a: "Wherever you want. Lucid runs on-prem or in your private cloud. Synthetic data is used only for training — it never enters production decisions." },
];

const techFaq = [
  { q: "Which algorithms and encodings are available?", a: "Gradient boosting (CatBoost) with optional probability calibration and automatic hyper-parameter tuning. Categorical features via weighted WoE and target-mean encoding; FeatureTools for lags, windows and calendar features; optional macro indicators joined on a date column." },
  { q: "How are leakage and overfitting handled?", a: "Out-of-sample or out-of-time splits with a custom cut-off date. The Lucid Agent runs explicit leakage and overfitting checks, and every configuration is versioned so runs are reproducible." },
  { q: "What does a generator run need?", a: "A prepared dataset with a target column. Pick zGAN or zEDGE and a mode — Fast, Medium, Advanced or Custom (batch size, epochs; diffusion and VAE settings for zEDGE) — then generate with Combine ON (real + synthetic) or OFF." },
  { q: "What do I get from the Deployment API?", a: "An endpoint URL and a request validator per model, sample request bodies and a test console. Bulk prediction scores blind datasets and reports AUC, Gini, F1, PR-AUC, approval rate and real vs model NPL." },
  { q: "What does it run on?", a: "A containerised FastAPI service backed by PostgreSQL and Redis, on-prem or in a private cloud. Scoring runs on CPU — no GPU required." },
];

const specs: [string, string][] = [
  ["Task types", "Classification · regression · clustering"],
  ["Data in", ".csv · .xlsx · .xls · .parquet (≤ 300 MB) · DB connector"],
  ["Validation", "Out-of-sample or out-of-time split, custom cut-off date"],
  ["Encoding", "Weighted WoE · Target Mean Encoding · FeatureTools"],
  ["Feature selection", "Manual · F-test · feature importance · SFA"],
  ["Synthetic data", "zGAN or zEDGE · Fast / Medium / Advanced / Custom · Combine ON/OFF"],
  ["Metrics", "AUC · Gini · F1 · PR-AUC · approval rate · real vs model NPL"],
  ["Explainability", "SHAP per decision · reproducible configs · full history"],
  ["Deployment", "REST endpoint + validator · on-prem or cloud · no GPU needed to score"],
  ["Architecture", "FastAPI · PostgreSQL · Redis · containerised"],
];

const apiReq = `POST /v1/models/credit-scoring-v1/predict
Content-Type: application/json
Authorization: Bearer <token>

{
  "age": 34,
  "monthly_income": 1450,
  "dti": 0.31,
  "history_months": 7,
  "region": "north",
  "product": "consumer_loan"
}`;
const apiRes = `200 OK

{
  "model": "credit-scoring-v1",
  "pd": 0.024,
  "score": 742,
  "decision": "approve",
  "reasons": [
    { "feature": "monthly_income", "shap": -0.41 },
    { "feature": "dti", "shap": -0.18 },
    { "feature": "history_months", "shap": 0.12 }
  ]
}`;

export default function LucidPage() {
  return (
    <>
      <PageHero scene="data" eyebrow="Lucid · no-code AutoML" title="Your scoring team, in one platform." sub="Lucid turns bank data into deployed, explainable models — with synthetic data from zGAN or zEDGE built in. No code. No months-long projects." tech={{ eyebrow: "Lucid · AutoML for credit risk", title: "AutoML for credit risk, synthetic data built in.", sub: "Validation, EDA and SFA, WoE / TME encoding, zGAN or zEDGE augmentation, calibrated gradient boosting, OOS / OOT validation, SHAP — and a REST endpoint per model. Every step configurable, versioned and logged." }}>
        <Reveal delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Aud
              business={<>
                <Button href="#how" variant="light">See how it works</Button>
                <Button href="/contact" variant="ghostDark">Book a walkthrough</Button>
              </>}
              tech={<>
                <Button href="#api" variant="light">See the API</Button>
                <Button href="#how" variant="ghostDark">See the pipeline</Button>
              </>}
            />
          </div>
        </Reveal>
        <Reveal delay={0.6}>
          <div className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <Aud
              business={[["Days", "not months, to a validated model"], ["0", "lines of code required"], ["1 click", "from model to live API"]].map(([v, l]) => (
                <div key={l}><p className="font-display text-3xl font-bold sm:text-4xl">{v}</p><p className="mt-1 text-sm text-white/55">{l}</p></div>
              ))}
              tech={[["OOS / OOT", "validation splits, custom cut-off"], ["≤ 300 MB", "CSV · XLSX · Parquet or DB connector"], ["REST", "endpoint + validator per model"]].map(([v, l]) => (
                <div key={l}><p className="font-display text-3xl font-bold sm:text-4xl">{v}</p><p className="mt-1 font-mono text-xs text-white/55">{l}</p></div>
              ))}
            />
          </div>
        </Reveal>
      </PageHero>

      {/* HOW IT WORKS — animated explainer */}
      <section id="how" className="relative scroll-mt-20 overflow-hidden bg-[#05090a] py-20">
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl text-white">
            <Reveal><Eyebrow dark>How Lucid works</Eyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="font-display mt-4 text-3xl font-bold leading-[1.05] sm:text-5xl">One engine per run. <span className="text-lime">Your choice.</span></h2></Reveal>
            <Reveal delay={0.2}><p className="mt-3 text-base text-white/60">zGAN and zEDGE don’t work together — you choose one to enrich your data, and Lucid turns the result into a working scoring model.</p></Reveal>
          </div>
          <Reveal delay={0.15}><LucidHowItWorks /></Reveal>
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

      {/* TECH ONLY: API + specs */}
      <ForTech>
        <section id="api" className="scroll-mt-20 bg-[#05090a] py-28 text-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <SectionHeading dark eyebrow="Deployment API" title="One endpoint per model." sub="Deploy from the model card and Lucid issues an endpoint URL and a request validator. Responses carry the probability of default, the score, the decision and SHAP contributions." />
              <Reveal delay={0.1} className="mt-8">
                <CodeSample title="credit-scoring-v1 · predict" request={apiReq} response={apiRes} note="Illustrative payload — the actual schema is generated from your model’s features." />
              </Reveal>
            </div>
            <div>
              <SectionHeading dark eyebrow="Under the hood" title="Technical specs." />
              <Reveal delay={0.1} className="mt-8"><SpecTable rows={specs} /></Reveal>
            </div>
          </div>
        </section>
      </ForTech>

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

      <section className="mx-auto max-w-4xl px-4 py-28 sm:px-6">
        <SectionHeading center eyebrow="FAQ" title="Questions, answered." />
        <Reveal delay={0.1} className="mt-12"><Aud business={<FAQ items={faq} />} tech={<FAQ items={techFaq} />} /></Reveal>
      </section>

      <Aud business={<CTABand title="Bring your data. Leave with a model." scene="cube" />} tech={<CTABand title="Bring a dataset. Leave with an OOT report." sub="Send an anonymised sample and a target definition — we return Gini, AUC, PR-AUC and PSI against your current model, plus the generator and model configs." scene="cube" />} />
    </>
  );
}
