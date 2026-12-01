"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { news } from "@/lib/data";

const cats = ["All", ...Array.from(new Set(news.map((n) => n.cat)))];
const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function NewsList() {
  const [cat, setCat] = useState("All");
  const list = news.filter((n) => cat === "All" || n.cat === cat);
  const [feat, ...rest] = list;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition ${cat === c ? "text-white" : "bg-paper hover:bg-line"}`}>
            {cat === c && <motion.span layoutId="nc" className="pill-on absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {feat && (
            <motion.a layout key={feat.title} href="https://zypl.ai/blog" target="_blank" rel="noreferrer" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-white md:col-span-2">
              <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-brand blur-[100px] transition group-hover:bg-brand-2" />
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="relative">
                <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">{feat.cat}</span>
                <p className="mt-4 text-sm text-white/50">{fmt(feat.date)}</p>
                <p className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">{feat.title}</p>
                <p className="mt-3 max-w-xl text-white/60">{feat.excerpt}</p>
              </div>
              <ArrowUpRight className="absolute right-8 top-8 h-7 w-7 text-white/40 transition group-hover:rotate-45 group-hover:text-lime" />
            </motion.a>
          )}
          {rest.map((n) => (
            <motion.a layout key={n.title} href="https://zypl.ai/blog" target="_blank" rel="noreferrer" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="group flex flex-col rounded-3xl border border-line p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-brand/10 px-2.5 py-1 font-semibold text-brand">{n.cat}</span>
                <span className="text-muted">{fmt(n.date)}</span>
              </div>
              <p className="mt-6 font-display text-xl font-bold leading-snug group-hover:text-brand">{n.title}</p>
              <p className="mt-3 text-sm text-muted">{n.excerpt}</p>
              <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold">Read <ArrowUpRight className="h-4 w-4" /></span>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
