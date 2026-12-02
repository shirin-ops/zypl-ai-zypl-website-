"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, Workflow, LayoutDashboard, Sparkles, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { RND_LABS_URL } from "@/lib/links";
import { AudienceToggle, PrefsToggles, usePrefs, type Audience } from "./Prefs";

const products = [
  { href: "/products/lucid", name: "Lucid", desc: "No-code AutoML: from bank data to a deployed model", icon: Workflow, tag: "Build" },
  { href: "/products/zadmin", name: "zypl.admin", desc: "Real-time decisioning, monitoring and rules", icon: LayoutDashboard, tag: "Decide" },
  { href: "/products/synthetic-data", name: "zGAN & zEDGE", desc: "Synthetic data engines for rare events", icon: Sparkles, tag: "Generate" },
];
const links = [
  { href: "/about", label: "About us" },
  { href: "/careers", label: "Careers" },
  { href: "/news", label: "News" },
  { href: RND_LABS_URL, label: "R&D Labs" },
  { href: "/contact", label: "Contact us" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setMobile(false); }, [pathname]);
  const lightHero = ["/news", "/contact"].includes(pathname);
  const { theme } = usePrefs();
  const onDark = theme === "dark" || (!scrolled && !mobile && !lightHero);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || mobile ? "bg-white/80 backdrop-blur-xl border-b border-line" : "bg-transparent"} ${onDark ? "text-white" : "text-ink"}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="zypl.ai home"><Logo light={onDark} /></Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <button
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition xl:px-4 ${onDark ? "hover:bg-white/10" : "hover:bg-ink/5"} ${pathname.startsWith("/products") ? (onDark ? "text-lime" : "text-brand") : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
            >
              Products <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-[1fr_180px] overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-2xl shadow-ink/10">
                    <div className="p-3">
                      {products.map((p) => (
                        <Link key={p.href} href={p.href} className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-paper">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white transition group-hover:bg-brand">
                            <p.icon className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="flex items-center gap-2 font-semibold">{p.name}<span className="rounded-full bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">{p.tag}</span></span>
                            <span className="text-sm text-muted">{p.desc}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/products/lucid#how" className="relative flex flex-col justify-end overflow-hidden bg-ink p-5 text-white">
                      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand blur-3xl opacity-70" />
                      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-brand-2 blur-3xl opacity-50" />
                      <span className="relative text-xs uppercase tracking-widest text-white/60">Animated</span>
                      <span className="relative mt-1 font-display text-lg font-semibold leading-tight">See how Lucid builds a scoring model</span>
                      <span className="relative mt-3 inline-flex items-center gap-1 text-sm text-lime">Watch it work <ArrowUpRight className="h-4 w-4" /></span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`rounded-full px-3 py-2 text-sm font-medium transition xl:px-4 ${onDark ? "hover:bg-white/10" : "hover:bg-ink/5"} ${pathname.startsWith(l.href) ? (onDark ? "text-lime" : "text-brand") : ""}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <AudienceToggle onDark={onDark} />
          <PrefsToggles onDark={onDark} />
          <Link href="/contact" className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition xl:inline-flex ${onDark ? "bg-white text-ink hover:bg-lime" : "bg-ink text-white hover:bg-brand"}`}>
            Book a demo
          </Link>
          <button className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${onDark ? "hover:bg-white/10" : "hover:bg-ink/5"}`} onClick={() => setMobile((v) => !v)} aria-label="Menu">
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-b border-line bg-white text-ink lg:hidden">
            <div className="space-y-1 px-4 pb-6 pt-2">
              <div className="flex items-center justify-between rounded-2xl bg-paper p-3">
                <span className="text-sm font-semibold">View</span>
                <MobileAudience />
              </div>
              <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-widest text-muted">Products</p>
              {products.map((p) => (
                <Link key={p.href} href={p.href} className="flex items-center gap-3 rounded-2xl p-3 hover:bg-paper">
                  <p.icon className="h-5 w-5 text-brand" />
                  <span className="font-semibold">{p.name}</span>
                </Link>
              ))}
              <div className="my-2 h-px bg-line" />
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-2xl p-3 font-semibold hover:bg-paper">{l.label}</Link>
              ))}
              <Link href="/contact" className="btn-dark mt-3 block rounded-full bg-ink py-3 text-center font-semibold text-white">Book a demo</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileAudience() {
  const { audience, setAudience } = usePrefs();
  const cur = audience ?? "business";
  return (
    <div className="flex rounded-full border border-ink/15 p-0.5 text-xs font-semibold">
      {(["business", "tech"] as Audience[]).map((a) => (
        <button key={a} onClick={() => setAudience(a)} aria-pressed={cur === a} className={`rounded-full px-3 py-1.5 ${cur === a ? "pill-on bg-ink text-white" : "opacity-60"}`}>
          {a === "business" ? "Business" : "Tech"}
        </button>
      ))}
    </div>
  );
}
