import type { Metadata } from "next";
import { BarChart3, Inbox, FileSearch, SlidersHorizontal, Users, ScrollText, Languages, ScanText, Activity, Ban, Landmark, Sparkle } from "lucide-react";
import DecisionSimulator from "@/components/DecisionSimulator";
import { Button, CTABand, FAQ, PageHero, Reveal, SectionHeading } from "@/components/ui";
import SceneBg from "@/components/SceneBg";

export const metadata: Metadata = { title: "zypl.admin — real-time decisioning", description: "Turn trained AI models into live scoring services. Thresholds, stop-factors, SHAP explanations, dashboards, monitoring and audit — in one place." };

const modules = [
  { i: BarChart3, t: "Dashboards", d: "Application volumes, decision mix and trends for every model, live." },
  { i: Inbox, t: "Applications", d: "Upload one by one or in bulk, filter, and export to Excel." },
  { i: FileSearch, t: "Application result", d: "Score, decision, loan parameters, SHAP explanations and an AI comment — exportable to PDF." },
  { i: SlidersHorizontal, t: "Model settings", d: "Tune thresholds, activate or archive models without technical support." },
  { i: Ban, t: "Stop-factors & rules", d: "Hard business rules sit on top of the model, exactly where your policy needs them." },
  { i: Activity, t: "Monitoring", d: "Data and prediction drift tracking, so you know when a model needs a refresh." },
  { i: Landmark, t: "IFRS 9", d: "Provisioning across the loan lifecycle, aligned with IFRS 9 or GAAP." },
  { i: ScanText, t: "OCR", d: "Read and extract data from application documents automatically." },
  { i: Sparkle, t: "Recommendation engine", d: "Suggest the right product, limit or next action for every client." },
  { i: Users, t: "Users & roles", d: "Add staff, assign roles, reset access — managed by your own admins." },
  { i: ScrollText, t: "Audit log", d: "Every action, by every user, filterable by date and person." },
  { i: Languages, t: "Multilingual", d: "Interface in English, Russian and Arabic, per user." },
];

const faq = [
  { q: "How does a model get into zypl.admin?", a: "From Lucid, it’s one click: Export installs the model inside zypl.admin with nothing to configure on the other side. Models built elsewhere can be connected over API." },
  { q: "Can we keep our existing loan-origination system?", a: "Yes. zypl.admin sits next to your LOS and core banking. Your systems send an application over API and receive the decision, score and reasons back in real time." },
  { q: "Who can change thresholds and rules?", a: "Whoever you allow. Roles and permissions are managed by your administrators, and every change lands in the audit log." },
  { q: "Is it secure?", a: "Access is granted per user with one-time passwords that are never stored on our side. zypl is ISO/IEC 27001:2022 certified, and zypl.admin can run fully on-prem." },
];

export default function ZAdminPage() {
  return (
    <>
      <PageHero scene="hub" eyebrow="zypl.admin · decisioning" title="From model to decision. In milliseconds." sub="zypl.admin turns trained AI models into live scoring services. Your risk team controls thresholds, rules and monitoring — without writing a ticket.">
        <Reveal delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#simulator" variant="light">Try the simulator</Button>
            <Button href="/contact" variant="ghostDark">Book a demo</Button>
          </div>
        </Reveal>
      </PageHero>

      <section id="simulator" className="scroll-mt-20 bg-paper py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading center eyebrow="Try it yourself" title="Be the credit committee." sub="Move the sliders and watch the score, the decision and the reasons change in real time — exactly as your loan officers will see them." />
          <Reveal delay={0.15} className="mt-12"><DecisionSimulator /></Reveal>
          <p className="mt-4 text-center text-xs text-muted">Illustrative model for demonstration only.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
        <SectionHeading eyebrow="Modules" title={<>Everything after the model. <span className="text-muted">In one place.</span></>} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <Reveal key={m.t} delay={(i % 4) * 0.05} className="bg-white">
              <div className="group h-full p-7 transition hover:bg-ink hover:text-white">
                <m.i className="h-6 w-6 text-brand transition group-hover:text-lime" />
                <p className="mt-6 font-display text-xl font-bold">{m.t}</p>
                <p className="mt-2 text-sm text-muted transition group-hover:text-white/60">{m.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-28 text-white">
        <SceneBg scene="scores" shade={0.7} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading dark eyebrow="The flow" title="Lucid builds it. zypl.admin runs it." />
          <div className="mt-14 grid gap-4 md:grid-cols-4">
            {[["Lucid", "Model trained, validated and exported in one click"], ["zypl.admin", "Thresholds, stop-factors and rules applied"], ["Your LOS", "Application in → score, decision and reasons out over API"], ["Monitoring", "Drift tracked; retrain in Lucid when it’s time"]].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="font-mono text-sm text-lime">0{i + 1}</span>
                  <p className="mt-4 font-display text-2xl font-bold">{t}</p>
                  <p className="mt-2 text-sm text-white/60">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-28 sm:px-6">
        <SectionHeading center eyebrow="FAQ" title="For your IT and risk teams." />
        <Reveal delay={0.1} className="mt-12"><FAQ items={faq} /></Reveal>
      </section>

      <CTABand scene="hub" title="Put your models to work." sub="See zypl.admin running on your own scenarios in a 30-minute demo." />
    </>
  );
}
