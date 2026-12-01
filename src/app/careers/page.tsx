import type { Metadata } from "next";
import { ArrowUpRight, Code2, FlaskConical, Handshake, Compass, HeartHandshake, GraduationCap } from "lucide-react";
import { Button, Eyebrow, PageHero, Reveal, SectionHeading } from "@/components/ui";
import { jobs } from "@/lib/data";
import SceneBg from "@/components/SceneBg";

export const metadata: Metadata = { title: "Careers", description: "Join the zyplies: a squad building antifragile AI for banks, lenders and governments across 20+ markets." };

const values = [
  ["Thrive under uncertainty", "The only constant is change. We assume ‘unknown unknowns’ and deliver anyway."],
  ["Build your legacy", "Own the mission as if zypl’s success depends on you — because it does."],
  ["Assume best intent", "We’ve ridden the uphills together. Empathy before judgement."],
  ["Feedback is a gift", "We give it with care and take it with resolve."],
  ["Be constructively contrarian", "We stress-test every idea — including our own."],
  ["Communicate beyond your lane", "Transparency by default. Silos slow us down."],
  ["Take initiative", "Leadership is horizontal. Don’t wait to be told."],
];

const teams = [
  { i: Code2, t: "Product", d: "Data, ML, engineering, infra" },
  { i: FlaskConical, t: "R&D", d: "Applied research & development" },
  { i: Handshake, t: "Go-to-market", d: "BD, sales, customer success" },
  { i: Compass, t: "Strategy", d: "Growth, partnerships, JVs" },
  { i: HeartHandshake, t: "People", d: "HR, finance, ops, legal" },
];

export default function CareersPage() {
  return (
    <>
      <PageHero scene="grid" eyebrow="Careers" title="Join the squad." sub="We’re 88 zyplies across Dubai, Dushanbe and beyond, putting AI into the hands of banks and governments in 20+ markets. The problems are hard. The impact is real.">
        <Reveal delay={0.5}><div className="mt-10"><Button href="#roles" variant="light">See open roles</Button></div></Reveal>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="How we work" title={<>Seven values. <span className="text-muted">Zero posters on the wall.</span></>} sub="We operate like a special-operations squad: small, trusted, and at our best when the stakes are high." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 0.06} className={i === 0 ? "sm:col-span-2" : ""}>
              <div className={`group h-full rounded-3xl p-7 transition ${i === 0 ? "bg-ink text-white" : "bg-paper hover:bg-brand hover:text-white"}`}>
                <span className={`font-mono text-sm ${i === 0 ? "text-lime" : "text-brand group-hover:text-lime"}`}>0{i + 1}</span>
                <p className={`mt-6 font-display font-bold ${i === 0 ? "text-4xl" : "text-2xl"}`}>{t}</p>
                <p className={`mt-2 ${i === 0 ? "text-white/60" : "text-muted group-hover:text-white/70"}`}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-28 text-white">
        <SceneBg scene="cube" shade={0.7} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow dark>zypl AI Academy</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-bold leading-[1.02] sm:text-6xl">We don’t just hire ML engineers. We make them.</h2>
              <p className="mt-5 text-lg text-white/65">Most of our team came through our in-house AI Academy — and went on to ship models used by banks on four continents. If you’re hungry to learn, there’s a path in.</p>
            </div>
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {teams.map((t, i) => (
                  <div key={t.t} className={`rounded-3xl border border-white/10 bg-white/[0.04] p-6 ${i === 4 ? "col-span-2" : ""}`}>
                    <t.i className="h-6 w-6 text-lime" />
                    <p className="mt-4 font-display text-xl font-bold">{t.t}</p>
                    <p className="text-sm text-white/55">{t.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal><div className="mt-10 flex items-center gap-3 text-white/50"><GraduationCap className="h-5 w-5" /> Engineering hub and Academy in Dushanbe · HQ at DIFC AI Campus, Dubai</div></Reveal>
        </div>
      </section>

      <section id="roles" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Open roles" title="Find your seat." />
        <div className="mt-12 divide-y divide-line border-y border-line">
          {jobs.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.06}>
              <a href={j.href} target="_blank" rel="noreferrer" className="group grid gap-2 py-8 transition md:grid-cols-[1fr_200px_200px_40px] md:items-center">
                <div>
                  <p className="font-display text-2xl font-bold transition group-hover:text-brand sm:text-3xl">{j.title}</p>
                  <p className="text-sm text-muted">{j.team}</p>
                </div>
                <p className="text-muted">{j.location}</p>
                <p className="text-muted">{j.type}</p>
                <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45 group-hover:text-brand" />
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 rounded-3xl bg-paper p-8 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-bold">Don’t see your role?</p>
              <p className="mt-1 text-muted">Great people create their own openings. Tell us what you’d build at zypl.</p>
            </div>
            <a href="mailto:info@zypl.ai?subject=Open%20application" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand sm:mt-0">Send an open application</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
