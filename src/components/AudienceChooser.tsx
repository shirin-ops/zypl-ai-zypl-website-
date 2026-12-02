"use client";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Briefcase, Code2, X, Check } from "lucide-react";
import { usePrefs, type Audience } from "./Prefs";

const OPTIONS: { key: Audience; icon: typeof Briefcase; title: string; desc: string }[] = [
  { key: "business", icon: Briefcase, title: "I’m on the business side", desc: "Impact on approvals and risk, how a pilot works, time to value" },
  { key: "tech", icon: Code2, title: "I’m on the technical side", desc: "Architecture, models, metrics, API and deployment" },
];

/** Two cards in the home hero: pick the version of the site that speaks your language. */
export function AudienceCards() {
  const { audience, setAudience } = usePrefs();
  return (
    <div className="mt-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Choose your view</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {OPTIONS.map((o) => {
          const on = audience === o.key;
          return (
            <motion.button
              key={o.key}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setAudience(o.key)}
              aria-pressed={on}
              className={`group relative flex items-start gap-3 rounded-2xl border p-4 text-left backdrop-blur-md transition ${on ? "border-brand-2 bg-brand/25" : "border-white/15 bg-white/[0.06] hover:border-white/35"}`}
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition ${on ? "bg-brand-2 text-ink" : "bg-white/10 text-white"}`}>
                <o.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-white">{o.title}</span>
                <span className="mt-0.5 block text-sm text-white/60">{o.desc}</span>
              </span>
              {on && <Check className="absolute right-3 top-3 h-4 w-4 text-brand-2" />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/** Non-blocking bottom panel for first-time visitors on inner pages. */
export function AudiencePrompt() {
  const { audience, setAudience } = usePrefs();
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem("zypl-aud-dismissed") === "1"; } catch {}
    if (audience || dismissed || pathname === "/") { setShow(false); return; }
    const t = setTimeout(() => setShow(true), 1400);
    return () => clearTimeout(t);
  }, [audience, pathname]);
  const close = () => { setShow(false); try { sessionStorage.setItem("zypl-aud-dismissed", "1"); } catch {} };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#05090a]/95 p-4 text-white shadow-2xl backdrop-blur-xl sm:bottom-5 sm:p-5"
          role="dialog"
          aria-label="Choose your view"
        >
          <button onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-white/50 hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></button>
          <p className="pr-8 font-display text-lg font-bold">Which version of zypl suits you?</p>
          <p className="mt-1 pr-8 text-sm text-white/60">We’ll speak your language. You can switch any time in the top bar.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {OPTIONS.map((o) => (
              <button key={o.key} onClick={() => setAudience(o.key)} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.05] p-3 text-left transition hover:border-brand-2 hover:bg-brand/20">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10"><o.icon className="h-4 w-4" /></span>
                <span><span className="block text-sm font-semibold">{o.key === "business" ? "Business view" : "Technical view"}</span><span className="block text-xs text-white/55">{o.desc}</span></span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
