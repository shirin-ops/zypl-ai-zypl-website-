"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send } from "lucide-react";

const interests = ["Lucid", "zypl.admin", "zGAN / zEDGE", "Partnership", "Research", "Press"];

export default function ContactForm() {
  const [sel, setSel] = useState<string[]>(["Lucid"]);
  const [f, setF] = useState({ name: "", email: "", company: "", msg: "" });
  const toggle = (x: string) => setSel((s) => (s.includes(x) ? s.filter((y) => y !== x) : [...s, x]));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nCompany: ${f.company}\nEmail: ${f.email}\nInterested in: ${sel.join(", ")}\n\n${f.msg}`;
    window.location.href = `mailto:info@zypl.ai?subject=${encodeURIComponent("Demo request — " + (f.company || f.name))}&body=${encodeURIComponent(body)}`;
  };
  const input = "w-full rounded-2xl border border-line bg-white px-4 py-3.5 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";
  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-line bg-white p-6 shadow-2xl shadow-ink/5 sm:p-10">
      <p className="font-semibold">I’m interested in</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {interests.map((x) => (
          <motion.button whileTap={{ scale: 0.95 }} type="button" key={x} onClick={() => toggle(x)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${sel.includes(x) ? "pill-on bg-ink text-white" : "bg-paper hover:bg-line"}`}>{x}</motion.button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <input required placeholder="Full name" className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required type="email" placeholder="Work email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input placeholder="Company / institution" className={`${input} sm:col-span-2`} value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
        <textarea rows={5} placeholder="Tell us about your portfolio or challenge" className={`${input} sm:col-span-2`} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
      </div>
      <button className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 font-semibold text-white transition hover:bg-ink">
        Request a demo <Send className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
      <p className="mt-3 text-center text-xs text-muted">Opens your email client with the request pre-filled.</p>
    </form>
  );
}
