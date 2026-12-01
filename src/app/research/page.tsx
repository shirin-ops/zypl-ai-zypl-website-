import type { Metadata } from "next";
import { ArrowUpRight, FlaskConical, Brain, Waves, Languages, LineChart, Combine } from "lucide-react";
import { Button, CTABand, Eyebrow, PageHero, Reveal, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "R&D — antifragile AI research", description: "zypl’s applied research in synthetic data, diffusion models, credit foundation models and low-resource language AI." };

const areas = [
  { i: FlaskConical, t: "Synthetic tabular data", d: "zGAN and zEDGE — generators that capture tails and regime shifts, not just averages." },
  { i: Waves, t: "Rare-event generation", d: "A standalone outlier module that plugs into every engine, for fraud and extreme transactions." },
  { i: Brain, t: "Credit foundation model", d: "A model pretrained only on synthetic data that scores from application #1 — Gini 40 on day 0." },
  { i: LineChart, t: "Synthetic time series", d: "Generating realistic transaction and repayment sequences, not just snapshots." },
  { i: Languages, t: "Low-resource languages", d: "Synthetic text for languages where real data is scarcest, starting with Tajik." },
  { i: Combine, t: "Unified multi-engine generation", d: "One product that selects and blends engines per dataset, with built-in quality control." },
];

const pubs = [
  { venue: "NeurIPS 2025 · Workshop on Generative AI in Finance", title: "zGAN: outlier-focused generative adversarial network for realistic synthetic data", href: "https://arxiv.org/abs/2410.20808", tag: "Peer-reviewed" },
  { venue: "arXiv · 2410.20808", title: "zGAN preprint — synthetic data with outlier generation for credit risk", href: "https://arxiv.org/pdf/2410.20808.pdf", tag: "Preprint" },
  { venue: "zypl R&D · 2026", title: "zGAN 2026 — oracle-guided synthetic data for credit scoring", href: "#", tag: "In progress" },
];

const roadmap = [
  { q: "Q3 2026", items: ["Make diffusion (zEDGE) reliable at scale", "Rare-event engine rebuilt: one module, both engines", "Reusable post-training optimisation layer"] },
  { q: "Q4 2026", items: ["Better rare-event coverage in zGAN & zEDGE", "Synthetic time-series generation", "Connect engines to the foundation model", "Evaluate flow matching as diffusion’s successor"] },
  { q: "Q1 2027", items: ["Unified multi-engine product, v1", "Time-series pilot on client-style data", "Multimodal generation on diffusion transformers"] },
];

export default function ResearchPage() {
  return (
    <>
      <PageHero eyebrow="R&D" title="Advance antifragile AI." sub="Most AI breaks when the world changes. Our research builds models that get stronger under uncertainty — by learning from futures that haven’t happened yet.">
        <Reveal delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#publications" variant="light">Publications</Button>
            <Button href="https://zehnlab.ai/" variant="ghostDark">Visit the AI Lab</Button>
          </div>
        </Reveal>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <Reveal>
          <p className="font-display max-w-5xl text-3xl font-bold leading-[1.15] sm:text-5xl">
            zGAN is the core of zypl. <span className="text-muted">It proves our R&amp;D-first DNA: frontier research that ships to production — and pays for the next round of research.</span>
          </p>
        </Reveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <Reveal key={a.t} delay={(i % 3) * 0.07}>
              <div className="group h-full rounded-3xl border border-line p-7 transition hover:-translate-y-1 hover:border-brand hover:shadow-xl hover:shadow-brand/10">
                <a.i className="h-7 w-7 text-brand" />
                <p className="mt-8 font-display text-xl font-bold">{a.t}</p>
                <p className="mt-2 text-sm text-muted">{a.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="publications" className="scroll-mt-20 bg-ink py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading dark eyebrow="Publications" title="Peer-reviewed, not just pitched." />
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {pubs.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <a href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group grid gap-3 py-8 md:grid-cols-[1fr_auto] md:items-center">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-white/40">{p.venue}</p>
                    <p className="mt-2 font-display text-2xl font-bold transition group-hover:text-lime sm:text-3xl">{p.title}</p>
                  </div>
                  <span className="flex items-center gap-3">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{p.tag}</span>
                    <ArrowUpRight className="h-6 w-6 text-white/40 transition group-hover:rotate-45 group-hover:text-lime" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Roadmap" title="What we’re building next." sub="Our public research roadmap. Ambitious on purpose." />
        <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
          {roadmap.map((r, i) => (
            <Reveal key={r.q} delay={i * 0.12}>
              <div className={`h-full rounded-3xl p-8 ${i === 0 ? "bg-ink text-white" : i === 1 ? "bg-brand text-white" : "bg-paper"}`}>
                <p className="font-display text-3xl font-bold">{r.q}</p>
                <p className={`mt-1 text-sm ${i < 2 ? "text-white/60" : "text-muted"}`}>{i === 0 ? "Shipped / in flight" : i === 1 ? "Now" : "Early look"}</p>
                <ul className="mt-6 space-y-3">
                  {r.items.map((it) => <li key={it} className="flex gap-3"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i < 2 ? "bg-lime" : "bg-brand"}`} />{it}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-[2rem] border border-line p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow>Work with us</Eyebrow>
              <h3 className="font-display mt-4 text-3xl font-bold sm:text-4xl">Researchers, banks, universities — let’s co-publish.</h3>
              <p className="mt-3 text-muted">We partner on benchmarks, datasets and joint papers. If you have a hard problem with too little data, we want to hear about it.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button href="/contact" variant="dark">Propose a collaboration</Button>
              <Button href="/careers" variant="ghost">Join R&amp;D</Button>
            </div>
          </div>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
