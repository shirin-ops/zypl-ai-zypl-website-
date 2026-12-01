import type { Metadata } from "next";
import { Zap, Sparkles, Globe2, AlertTriangle, CloudLightning, Lock, Scale } from "lucide-react";
import SyntheticScatter from "@/components/SyntheticScatter";
import { Button, CTABand, Counter, FAQ, PageHero, Reveal, SectionHeading } from "@/components/ui";
import SceneBg from "@/components/SceneBg";

export const metadata: Metadata = { title: "zGAN & zEDGE — synthetic data engines", description: "Patented synthetic data engines that teach credit, fraud and collections models the rare events their history barely contains." };

const why = [
  { i: Globe2, t: "Too little data", d: "New segment, new region, new product — synthetic borrowers fill the gap." },
  { i: CloudLightning, t: "Rare events", d: "Defaults, fraud and crises your history barely recorded, generated on demand." },
  { i: Lock, t: "Privacy", d: "Statistically realistic rows that never copy a real customer." },
  { i: Scale, t: "Stress tests", d: "Simulate economic scenarios and regime shifts before they happen." },
];

const faq = [
  { q: "Is this just oversampling like SMOTE?", a: "No. SMOTE interpolates between existing points. zGAN and zEDGE learn the full joint distribution of your data — including the tails — and generate new borrowers from it. In our 2026 tests on bank data, zGAN beat SMOTE in 6 of 7 comparisons." },
  { q: "Does synthetic data always help?", a: "Honestly — no, and we’ll tell you when it doesn’t. Across 15 bank portfolios our R&D saw robust gains on some books and none on others. That’s why every engagement is validated out-of-time, on a future period, before anything goes live." },
  { q: "How much synthetic data should be added?", a: "A small share works best — usually 5–10% of the training sample. Above ~30% quality drops almost everywhere." },
  { q: "Can synthetic data leak real customers?", a: "Generators are checked with privacy tests before use, and synthetic data only enriches training — it never enters production decisions." },
];

export default function SyntheticPage() {
  return (
    <>
      <PageHero scene="wave" eyebrow="zGAN & zEDGE · synthetic data" title="Teach your models the futures your data never saw." sub="Our patented engines generate realistic synthetic borrowers — especially the rare ones that matter most. Built into Lucid, usable without a single line of code.">
        <Reveal delay={0.5}><div className="mt-10"><Button href="#compare" variant="light">Compare the engines</Button></div></Reveal>
      </PageHero>

      <section className="relative overflow-hidden bg-ink pb-28 pt-4">
        <SceneBg scene="dist" shade={0.7} />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal><SyntheticScatter /></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Why synthetic" title="When history isn’t enough." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.07}>
              <div className="h-full rounded-3xl bg-paper p-7">
                <w.i className="h-7 w-7 text-brand" />
                <p className="mt-8 font-display text-xl font-bold">{w.t}</p>
                <p className="mt-2 text-sm text-muted">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="compare" className="scroll-mt-20 px-4 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-lime via-[#6aa9ac] to-brand-2 p-8 text-ink sm:p-12">
              <Zap className="h-10 w-10" />
              <p className="mt-8 font-mono text-sm font-semibold uppercase tracking-widest">First generation · GAN</p>
              <h3 className="font-display mt-2 text-5xl font-bold">zGAN</h3>
              <p className="mt-4 max-w-md text-lg">Two neural networks compete: one invents synthetic borrowers, the other tries to catch the fakes. The result is sharp, realistic rare events.</p>
              <ul className="mt-8 space-y-3 font-medium">
                <li>✓ Excellent on defaults, fraud and crises</li>
                <li>✓ Faster, simpler to configure</li>
                <li>✓ +0.03–0.05 AUC vs CTGAN, TVAE, CopulaGAN</li>
                <li>✓ Peer-reviewed: NeurIPS 2025 workshop</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-ink p-8 text-white sm:p-12">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <Sparkles className="relative h-10 w-10 text-lime" />
              <p className="relative mt-8 font-mono text-sm font-semibold uppercase tracking-widest text-white/60">Next generation · latent diffusion</p>
              <h3 className="font-display relative mt-2 text-5xl font-bold">zEDGE</h3>
              <p className="relative mt-4 max-w-md text-lg text-white/80">Compresses your data into a latent space, then learns to build new borrowers out of noise — the same idea behind image-generating AI, tuned for tables.</p>
              <ul className="relative mt-8 space-y-3 font-medium">
                <li>✓ More stable, more predictable results</li>
                <li>✓ Thin books, rare defaults, macro drift</li>
                <li>✓ +0.029 mean ROC-AUC across 62 datasets</li>
                <li>✓ +20% PR-AUC on a bank backtest</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Proof" title="Numbers, not adjectives." />
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {[
            { v: 6, s: " of 7", l: "head-to-head wins vs SMOTE on bank data, by 5–16 pp" },
            { v: 5, s: " of 8", l: "benchmarks won vs horizontal synthetic-data engines" },
            { v: 100, s: "M+", l: "synthetic records generated across 9 markets" },
            { v: 62, s: "", l: "public datasets in the zEDGE benchmark" },
          ].map((x, i) => (
            <Reveal key={x.l} delay={i * 0.07}>
              <div className="h-full rounded-3xl border border-line p-7">
                <p className="font-display text-5xl font-bold text-brand"><Counter to={x.v} suffix={x.s} /></p>
                <p className="mt-3 text-sm text-muted">{x.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-6 flex gap-4 rounded-3xl border border-[#ffc857]/50 honest-box bg-[#fff8e6] p-6 sm:p-8">
            <AlertTriangle className="h-6 w-6 shrink-0 text-[#b7791f]" />
            <div>
              <p className="font-display text-xl font-bold">Our honest take.</p>
              <p className="mt-2 text-muted">Synthetic data can deliver a measurable lift — but the effect depends on the portfolio. The same engine gave +1.6 pp on one loan book and nothing on another. That’s why we tune the share per portfolio, keep it small, and prove every gain on future data before going live.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-paper py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading center eyebrow="FAQ" title="For the sceptics. (We like sceptics.)" />
          <Reveal delay={0.1} className="mt-12"><FAQ items={faq} /></Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button href="https://arxiv.org/abs/2410.20808" variant="dark">Read the zGAN paper</Button>
              <Button href="/products/lucid#how" variant="ghost">Try them in Lucid</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
