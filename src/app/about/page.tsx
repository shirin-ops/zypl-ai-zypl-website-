import type { Metadata } from "next";
import Image from "next/image";
import { Award, MapPin } from "lucide-react";
import { CTABand, Counter, PageHero, Reveal, SectionHeading } from "@/components/ui";
import { board, team } from "@/lib/data";
import Timeline from "@/components/Timeline";
import SceneBg from "@/components/SceneBg";

export const metadata: Metadata = { title: "About us", description: "zypl.ai was born at Stanford and built in emerging markets. We pioneer synthetic data for resilient AI across macro cycles." };

const awards = [
  "1st place of 330 startups — Google for Startups accelerator, Astana Hub",
  "AI startup of the year 2023 — Digital Bridge",
  "#1 globally in risk & predictive analytics — AI World Series",
  "Mastercard Lighthouse UAE — first cohort, 2026",
  "Hub71 and FintechHive (DIFC) accelerators",
  "ISO/IEC 27001:2022 certified",
];

function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function Person({ p, dark = false }: { p: { name: string; role: string; bio: string; initials: string; photo?: string; linkedin?: string }; dark?: boolean }) {
  return (
    <div className={`group h-full overflow-hidden rounded-3xl transition ${dark ? "bg-white/[0.04] hover:bg-white/[0.08]" : "bg-paper hover:bg-ink hover:text-white"}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#d9dbdf]">
        {p.linkedin && (
          <a href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#0a66c2] shadow-md transition hover:scale-110 hover:bg-white">
            <LinkedInIcon className="h-4 w-4" />
          </a>
        )}
        {p.photo ? (
          <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
        ) : (
          <span className="grid h-full place-items-center bg-gradient-to-br from-brand to-brand-2 font-display text-4xl font-bold text-white">{p.initials}</span>
        )}
        
      </div>
      <div className="p-6">
      <p className="font-display text-xl font-bold">{p.name}</p>
      <p className={`text-sm font-semibold ${dark ? "text-lime" : "text-brand group-hover:text-lime"}`}>{p.role}</p>
      <p className={`mt-3 text-sm ${dark ? "text-white/60" : "text-muted group-hover:text-white/60"}`}>{p.bio}</p>
      {p.linkedin && (
        <a href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`} className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold transition ${dark ? "text-white/80 hover:text-white" : "text-brand group-hover:text-brand-2 hover:underline"}`}>
          <LinkedInIcon className="h-4 w-4" /> LinkedIn
        </a>
      )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero scene="growth" eyebrow="About us" title="From impossible to reality." sub="zypl.ai was ideated at Stanford and built in emerging markets — where data is scarce, shocks are frequent, and getting credit right changes lives." />

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Vision", "Advance antifragile AI."],
            ["Mission", "Pioneer synthetic data for resilient AI modelling across macro cycles."],
            ["Ethos", "From impossible to reality."],
          ].map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.08}>
              <div className={`h-full rounded-3xl p-8 ${i === 1 ? "bg-brand text-white" : "bg-paper"}`}>
                <p className={`font-mono text-xs uppercase tracking-widest ${i === 1 ? "text-white/60" : "text-muted"}`}>{k}</p>
                <p className="mt-6 font-display text-3xl font-bold leading-tight">{v}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[[88, "", "people, mostly ML engineers"], [20, "+", "markets"], [60, "+", "financial institutions"], [2, "", "HQs: Dubai & Dushanbe"]].map(([v, s, l]) => (
            <Reveal key={l as string}>
              <div className="rounded-3xl border border-line p-6">
                <p className="font-display text-4xl font-bold"><Counter to={v as number} suffix={s as string} /></p>
                <p className="mt-1 text-sm text-muted">{l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-28 text-white">
        <SceneBg scene="swans" shade={0.72} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading dark eyebrow="Our story" title="Six years. Five continents." />
          <div className="mt-14"><Timeline /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Leadership" title="The people behind the engines." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((p, i) => <Reveal key={p.name} delay={i * 0.06}><Person p={p} /></Reveal>)}
        </div>
        <p className="mt-16 font-mono text-xs uppercase tracking-widest text-muted">Board of directors</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((p, i) => <Reveal key={p.name} delay={i * 0.06}><Person p={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-paper py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Recognition" title="Recognised by people who’ve seen a lot of startups." />
            <ul className="mt-10 space-y-4">
              {awards.map((a, i) => (
                <Reveal key={a} delay={i * 0.05}>
                  <li className="flex gap-4 rounded-2xl bg-white p-5"><Award className="h-5 w-5 shrink-0 text-brand" /><span className="font-medium">{a}</span></li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Offices" title="Where to find us." />
            <div className="mt-10 space-y-4">
              {[["Dubai, UAE · HQ", "Unit 906, Level 09, Innovation One, Dubai International Financial Centre (DIFC AI Campus)"], ["Dushanbe, Tajikistan", "Ayni street, 50/51 — home of our engineering hub and AI Academy"]].map(([c, a]) => (
                <Reveal key={c}>
                  <div className="rounded-3xl bg-ink p-8 text-white">
                    <MapPin className="h-6 w-6 text-lime" />
                    <p className="mt-6 font-display text-2xl font-bold">{c}</p>
                    <p className="mt-2 text-white/60">{a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand title="Let’s build something antifragile." sub="Talk to our team about your portfolio, your market or your hardest data problem." />
    </>
  );
}
