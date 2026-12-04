import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";
import ScrollShowcase from "@/components/ScrollShowcase";
import SceneBg from "@/components/SceneBg";
import { AudienceTabs, StackFlow, UseCases, PocTimeline } from "@/components/HomeSections";
import { Button, CTABand, Counter, Eyebrow, FAQ, Marquee, Reveal, SectionHeading, WordReveal } from "@/components/ui";
import { Aud } from "@/components/Prefs";
import { AudienceCards } from "@/components/AudienceChooser";
import { TechArchitecture } from "@/components/TechBlocks";
import { news, partners, stats } from "@/lib/data";

const bizFaq = [
  { q: "How quickly will we see results?", a: "A paid proof of concept takes about four weeks on your own data. If it hits the agreed targets, contracting and go-live usually follow within a few months — including 8+ weeks of shadow scoring." },
  { q: "What if zypl doesn’t beat our current model?", a: "Then it doesn’t go live. Targets for Gini, approvals or risk are agreed before the pilot, and our model only replaces yours after beating it on your data." },
  { q: "How is zypl paid?", a: "A fixed-fee proof of concept, then a subscription licence per model or use case. As you add use cases — collections, fraud, provisioning — you add models, not new vendors." },
  { q: "Do we need our own data science team?", a: "No. Lucid is no-code and our team supports the pilot end to end. If you do have data scientists, they keep full control of every step." },
  { q: "Will it satisfy our regulator?", a: "Every decision comes with an explanation, every action is logged, and models pass your own model-risk validation before going live. zypl is ISO/IEC 27001:2022 certified." },
];

const techStats = [
  ["+0.029", "mean ROC-AUC uplift, zEDGE on 62 datasets"],
  ["+20%", "PR-AUC on a bank backtest (zEDGE)"],
  ["6 / 7", "head-to-head wins vs SMOTE (zGAN)"],
  ["5–10%", "synthetic share where gains hold out-of-time"],
];

const techFaq = [
  { q: "Can it run on-premise?", a: "Yes. Lucid and zypl.admin ship as containers and run fully inside your infrastructure or private cloud. Nothing leaves your perimeter; no GPU is required for scoring." },
  { q: "Does synthetic data ever touch live decisions?", a: "No. Synthetic data only enriches the training sample. Production decisions are made on real applicant data, with SHAP explanations and a plain-language reason for every decision." },
  { q: "How does it integrate with our stack?", a: "Every deployed model gets a REST endpoint with a request validator. Data comes in via file upload (.csv, .xlsx, .parquet) or a direct database connector. zypl.admin plugs into your loan-origination flow over API." },
  { q: "How do you handle model risk and compliance?", a: "No model goes live without zypl validation, your model-risk validation, human approval and 8+ weeks of shadow scoring. zypl is ISO/IEC 27001:2022 certified, with SOC 2 Type II under way." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink pt-32 pb-24 text-white sm:pt-40">
        <SceneBg scene="data" eager shade={0.5} fadeLeft />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Aud
              business={<>
                <Reveal><Eyebrow dark>Synthetic AI for financial decisions</Eyebrow></Reveal>
                <h1 className="font-display mt-6 text-5xl font-bold leading-[0.95] sm:text-7xl xl:text-[5.5rem]">
                  <WordReveal text="Decide on the future," />
                  <br />
                  <span className="text-gradient"><WordReveal text="not just the past." /></span>
                </h1>
                <Reveal delay={0.5}>
                  <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
                    Every model learns from history. Ours also learns from the futures your data has never seen — so banks, lenders and governments approve more people with less risk.
                  </p>
                </Reveal>
                <Reveal delay={0.65}>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Button href="/contact" variant="light">Book a demo</Button>
                    <Link href="/products/lucid#how" className="group inline-flex items-center gap-3 rounded-full px-4 py-3.5 text-sm font-semibold text-white">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition group-hover:bg-lime group-hover:text-ink"><Play className="h-4 w-4" /></span>
                      See how Lucid works
                    </Link>
                  </div>
                </Reveal>
              </>}
              tech={<>
                <Reveal><Eyebrow dark>For data science & engineering teams</Eyebrow></Reveal>
                <h1 className="font-display mt-6 text-5xl font-bold leading-[0.95] sm:text-7xl xl:text-[5.5rem]">
                  <WordReveal text="Model the tails," />
                  <br />
                  <span className="text-gradient"><WordReveal text="not just the mean." /></span>
                </h1>
                <Reveal delay={0.5}>
                  <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
                    Tabular generative models — zGAN (adversarial) and zEDGE (latent diffusion) — augment your training data with rare defaults and fraud. Lucid trains, validates out-of-time and serves the model over REST; zypl.admin runs the decision layer.
                  </p>
                </Reveal>
                <Reveal delay={0.65}>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Button href="#architecture" variant="light">See the architecture</Button>
                    <Button href="/contact" variant="ghostDark">Talk to an engineer</Button>
                  </div>
                </Reveal>
              </>}
            />
            <Reveal delay={0.8}><AudienceCards /></Reveal>
          </div>
          <HeroVisual />
        </div>

        {/* stats */}
        <div className="relative mx-auto mt-24 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 px-0 sm:mx-6 lg:mx-auto lg:grid-cols-4">
          <Aud
            business={stats.map((s) => (
              <div key={s.label} className="bg-[#05090a]/75 p-6 backdrop-blur-md sm:p-8">
                <p className="font-display text-4xl font-bold sm:text-5xl"><Counter to={s.to} prefix={s.prefix} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm text-white/55">{s.label}</p>
              </div>
            ))}
            tech={techStats.map(([v, l]) => (
              <div key={l} className="bg-[#05090a]/75 p-6 backdrop-blur-md sm:p-8">
                <p className="font-display text-4xl font-bold sm:text-5xl">{v}</p>
                <p className="mt-2 font-mono text-xs text-white/55">{l}</p>
              </div>
            ))}
          />
        </div>
      </section>

      {/* SCROLL SHOWCASE (Revolut-style) */}
      <ScrollShowcase />

      {/* LOGOS */}
      <section className="border-b border-line py-10">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-muted">Backed, recognised and partnered with</p>
        <Marquee items={partners} />
      </section>

      {/* PROBLEM — big statement */}
      <section className="relative overflow-hidden bg-ink py-32 text-white">
        <SceneBg scene="grid" shade={0.62} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Aud
          business={<Reveal>
            <p className="font-display max-w-5xl text-3xl font-bold leading-[1.15] sm:text-5xl">
              Every model needs history. <span className="text-white/55">But the borrowers who need credit most — new, thin-file, in emerging markets — have the least of it. And when a black swan hits, history stops being a guide.</span>
            </p>
          </Reveal>}
          tech={<Reveal>
            <p className="font-display max-w-5xl text-3xl font-bold leading-[1.15] sm:text-5xl">
              Credit data is imbalanced and non-stationary. <span className="text-white/55">With defaults at 1–3%, a classifier learns from a few hundred positives — and a regime shift moves the decision boundary out from under it. Synthetic minority and tail samples show the model the region where errors cost most.</span>
            </p>
          </Reveal>}
        />
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            ["26M", "customer histories a leading neobank needed to train its foundation model", "1–3%", "typical share of defaults: severe class imbalance"],
            ["~$1T", "of unexpected bank provisions triggered by COVID-19 alone", "OOT", "every gain is confirmed on a later, out-of-time period"],
            ["$5.2T", "of unmet SME financing demand every year", ">30%", "synthetic share where quality drops as the model memorises synthetic rows"],
          ].map(([v, l, tv, tl], i) => (
            <Reveal key={v} delay={i * 0.1}>
              <div className="rounded-3xl border border-white/15 bg-black/30 p-8 backdrop-blur-md">
                <p className="font-display text-5xl font-bold text-[#7dd3fc]"><Aud business={v} tech={tv} /></p>
                <p className="mt-3 text-white/65"><Aud business={l} tech={tl} /></p>
              </div>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* AUDIENCES */}
      <section id="architecture" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-28 sm:px-6">
        <Aud
          business={<>
            <SectionHeading eyebrow="Who it’s for" title={<>One stack. <span className="text-brand">Three kinds of impact.</span></>} />
            <div className="mt-12"><AudienceTabs /></div>
          </>}
          tech={<TechArchitecture />}
        />
      </section>

      {/* STACK */}
      <section className="relative overflow-hidden bg-ink py-28 text-white">
        <SceneBg scene="pipeline" shade={0.68} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading dark eyebrow="The zypl stack" title={<>From synthetic data to a live decision.</>} sub="One standard stack, configured per client — not a bespoke build. Your team works on data mapping and integration; we bring the engines." />
          <div className="mt-16"><StackFlow /></div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Use cases" title={<>Built for the moments <br className="hidden sm:block" />that move your P&amp;L.</>} />
          <Reveal><Button href="/products/lucid" variant="ghost">Explore Lucid</Button></Reveal>
        </div>
        <div className="mt-12"><UseCases /></div>
      </section>

      {/* LUCID TEASER */}
      <section className="px-4 sm:px-6">
        <Reveal>
          <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white sm:p-14 lg:grid-cols-2 lg:gap-12">
            <SceneBg scene="cube" shade={0.4} pinned={false} />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05090a]/90 via-[#05090a]/50 to-transparent" />
            <div className="relative">
              <Eyebrow dark>How Lucid works</Eyebrow>
              <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] sm:text-6xl">Pick an engine. Watch a model appear.</h2>
              <p className="mt-5 max-w-md text-lg text-white/75">Start from your bank data, enrich it with zGAN or zEDGE, and let Lucid train, validate and deploy the model — no code, no waiting.</p>
              <div className="mt-8"><Button href="/products/lucid#how" variant="light">See how it works</Button></div>
            </div>
            <div className="relative mt-10 grid grid-cols-2 gap-3 lg:mt-0">
              {["Upload bank data", "Choose zGAN or zEDGE", "Train & validate", "Deploy via API"].map((s, i) => (
                <div key={s} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                  <span className="font-display text-3xl font-bold text-lime">0{i + 1}</span>
                  <p className="mt-6 font-semibold">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* HOW WE START */}
      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <Aud
          business={<>
            <SectionHeading eyebrow="How we start" title={<>Four weeks to proof. <span className="text-muted">On your data.</span></>} sub="80% of our proofs of concept hit their target, and 90% of live contracts stay with us." />
            <div className="mt-12"><PocTimeline /></div>
          </>}
          tech={<>
            <SectionHeading eyebrow="Validation protocol" title={<>How we prove it. <span className="text-muted">On your data.</span></>} sub="The same protocol on every pilot: metrics agreed up front, out-of-time testing, shadow mode before production." />
            <div className="mt-12"><PocTimeline tech /></div>
          </>}
        />
      </section>

      {/* FOR TECH TEAMS */}
      <section className="bg-paper py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
          <Aud
            business={<>
              <div>
                <SectionHeading eyebrow="Before you decide" title="The questions every bank asks us first." sub="Time to value, risk, cost — and what happens if it doesn’t work." />
                <Reveal delay={0.1}>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["4-week pilot", "Paid PoC", "Shadow mode", "Live only if better", "Explainable decisions"].map((t) => (
                      <span key={t} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold">{t}</span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.1}><FAQ items={bizFaq} /></Reveal>
            </>}
            tech={<>
              <div>
                <SectionHeading eyebrow="Security & compliance" title="Built to pass your model-risk review." sub="Straight answers on deployment, data security and compliance — for your risk, IT and security teams." />
                <Reveal delay={0.1}>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["ISO/IEC 27001:2022", "On-prem", "REST API", "SHAP", "IFRS 9", "OOT validation", "Audit log"].map((t) => (
                      <span key={t} className="rounded-full border border-line bg-white px-3 py-1.5 font-mono text-xs">{t}</span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.1}><FAQ items={techFaq} /></Reveal>
            </>}
          />
        </div>
      </section>

      {/* NEWS */}
      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Newsroom" title="What’s new at zypl." />
          <Reveal><Link href="/news" className="group inline-flex items-center gap-2 font-semibold">All news <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link></Reveal>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {news.slice(0, 3).map((n, i) => (
            <Reveal key={n.title} delay={i * 0.08}>
              <Link href="/news" className="group flex h-full flex-col rounded-3xl border border-line p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 font-semibold text-brand">{n.cat}</span>
                  <span className="text-muted">{new Date(n.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                </div>
                <p className="mt-6 font-display text-xl font-bold leading-snug group-hover:text-brand">{n.title}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Aud business={<CTABand />} tech={<CTABand title="Send a sample. Get a validation report." sub="Share an anonymised dataset and your target definition — we return an out-of-time report against your current model: Gini, AUC, PR-AUC and PSI." />} />
    </>
  );
}
