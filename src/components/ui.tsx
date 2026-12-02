"use client";
import Link from "next/link";
import { motion, useInView, animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { usePrefs } from "./Prefs";
import SceneBg, { type Scene } from "./SceneBg";

export function Reveal({ children, delay = 0, className = "", y = 24 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const { t } = usePrefs();
  const words = t(text).split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Counter({ to, prefix = "", suffix: rawSuffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const { t } = usePrefs();
  const tr = t(rawSuffix);
  const suffix = tr !== rawSuffix && /^\s/.test(rawSuffix) ? " " + tr : tr;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const txt = useTransform(mv, (v) => prefix + v.toFixed(decimals) + suffix);
  const [val, setVal] = useState(prefix + (0).toFixed(decimals) + suffix);
  useEffect(() => { setVal(prefix + mv.get().toFixed(decimals) + suffix); return txt.on("change", setVal); }, [txt, mv, prefix, suffix, decimals]);
  useEffect(() => {
    if (inView) animate(mv, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
  }, [inView, mv, to]);
  return <span ref={ref}>{val}</span>;
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${dark ? "bg-white/10 text-white/80" : "bg-brand/10 text-brand"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-lime" : "bg-brand"}`} />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, sub, dark = false, center = false }: { eyebrow?: string; title: React.ReactNode; sub?: React.ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className={`font-display mt-4 text-4xl font-bold leading-[1.02] sm:text-5xl md:text-6xl ${dark ? "text-white" : ""}`}>{title}</h2>
      {sub && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{sub}</p>}
    </Reveal>
  );
}

export function Button({ href, children, variant = "dark", className = "" }: { href: string; children: React.ReactNode; variant?: "dark" | "light" | "brand" | "ghost" | "ghostDark"; className?: string }) {
  const styles = {
    dark: "btn-dark bg-ink text-white hover:bg-brand",
    light: "keep-light bg-white text-ink hover:bg-lime",
    brand: "bg-brand text-white hover:bg-ink",
    ghost: "btn-ghost border border-ink/15 text-ink hover:border-ink",
    ghostDark: "border border-white/20 text-white hover:border-white",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${styles} ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </Link>
  );
}

export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className="mask-fade-x overflow-hidden">
      <div className="flex w-max animate-marquee gap-12 py-2">
        {[...items, ...items].map((t, i) => (
          <span key={i} className={`whitespace-nowrap font-display text-xl font-semibold sm:text-2xl ${dark ? "text-white/40" : "text-ink/35"}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function FAQ({ items, dark = false }: { items: { q: string; a: React.ReactNode }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-white/10" : "divide-line border-line"} border-y`}>
      {items.map((it, i) => (
        <div key={i}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
            <span className={`font-display text-lg font-semibold sm:text-xl ${dark ? "text-white" : ""}`}>{it.q}</span>
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${dark ? "bg-white/10 text-white" : "bg-paper"}`}>
              <Plus className="h-4 w-4" />
            </motion.span>
          </button>
          <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} className="overflow-hidden">
            <div className={`pb-6 pr-12 leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{it.a}</div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export function CTABand({ title = "See what your data hasn’t seen yet.", sub = "Run a 4-week paid proof of concept on your own portfolio. We go live only when we beat your current model.", scene = "rings" }: { title?: string; sub?: string; scene?: Scene }) {
  return (
    <section className="px-4 py-24 sm:px-6">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-center text-white sm:px-12">
          <SceneBg scene={scene} shade={0.45} pinned={false} />
          <div className="relative">
            <h2 className="font-display mx-auto max-w-3xl text-4xl font-bold leading-[1.02] sm:text-6xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{sub}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button href="/contact" variant="light">Book a demo</Button>
              <Button href="/products/lucid#how" variant="ghostDark">See how Lucid works</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function PageHero({ eyebrow, title, sub, children, dark = true, scene, tech }: { eyebrow: string; title: string; sub: React.ReactNode; children?: React.ReactNode; dark?: boolean; scene?: Scene; tech?: { title: string; sub: React.ReactNode; eyebrow?: string } }) {
  const { audience } = usePrefs();
  if (audience === "tech" && tech) { title = tech.title; sub = tech.sub; eyebrow = tech.eyebrow ?? eyebrow; }
  return (
    <section className={`relative overflow-hidden pt-32 pb-20 sm:pt-40 ${dark ? "bg-ink text-white" : "bg-paper"}`}>
      {scene ? (
        <SceneBg scene={scene} eager shade={0.5} fadeLeft />
      ) : (
        <>
          <div className={`absolute inset-0 ${dark ? "bg-grid" : "bg-grid-light"}`} style={{ maskImage: "radial-gradient(ellipse at top, #000 30%, transparent 75%)" }} />
          {dark && <div className="absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-brand/40 blur-[140px]" />}
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal><Eyebrow dark={dark}>{eyebrow}</Eyebrow></Reveal>
        <h1 className="font-display mt-6 max-w-5xl text-5xl font-bold leading-[0.98] sm:text-7xl md:text-8xl"><WordReveal key={title} text={title} /></h1>
        <Reveal delay={0.3}><p className={`mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl ${dark ? "text-white/70" : "text-muted"}`}>{sub}</p></Reveal>
        {children}
      </div>
    </section>
  );
}
