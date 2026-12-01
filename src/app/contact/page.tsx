import type { Metadata } from "next";
import { Mail, MapPin, Globe } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Reveal, WordReveal, Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Contact & demo", description: "Book a demo of Lucid, zypl.admin and our synthetic data engines." };

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-paper pb-28 pt-32 sm:pt-40">
      <div className="absolute inset-0 bg-grid-light" style={{ maskImage: "radial-gradient(ellipse at top, #000 30%, transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal><Eyebrow>Contact</Eyebrow></Reveal>
          <h1 className="font-display mt-6 text-5xl font-bold leading-[0.98] sm:text-7xl"><WordReveal text="Let’s talk about your data." /></h1>
          <Reveal delay={0.3}><p className="mt-6 max-w-md text-lg text-muted">A 30-minute call, then a 4-week proof of concept on your own portfolio. We go live only when we beat your current model.</p></Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 space-y-5">
              <a href="mailto:info@zypl.ai" className="flex items-center gap-4 font-semibold hover:text-brand"><span className="grid h-11 w-11 place-items-center rounded-full bg-white"><Mail className="h-5 w-5" /></span>info@zypl.ai</a>
              <a href="https://www.linkedin.com/company/zyplai/" className="flex items-center gap-4 font-semibold hover:text-brand"><span className="grid h-11 w-11 place-items-center rounded-full bg-white"><Globe className="h-5 w-5" /></span>linkedin.com/company/zyplai</a>
              <p className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white"><MapPin className="h-5 w-5" /></span><span className="text-muted"><span className="font-semibold text-ink">Dubai</span> — Unit 906, Level 09, Innovation One, DIFC<br /><span className="font-semibold text-ink">Dushanbe</span> — Ayni street, 50/51</span></p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}><ContactForm /></Reveal>
      </div>
    </section>
  );
}
