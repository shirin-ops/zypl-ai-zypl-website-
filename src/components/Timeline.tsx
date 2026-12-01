"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const items = [
  { y: "2020", t: "Born at Stanford", d: "Ideated at Stanford’s Startup Garage by a GSB & HKS alum." },
  { y: "2021", t: "1st of 330", d: "Won Google for Startups accelerator at Astana Hub." },
  { y: "2022", t: "First investors", d: "First institutional funding; expansion across Central Asia." },
  { y: "2023", t: "Into MENA", d: "DIFC licence, $60M in loans via zypl.score, AI startup of the year." },
  { y: "2024", t: "South-East Asia", d: "Expansion to SEA; Hub71 accelerator in Abu Dhabi." },
  { y: "2025", t: "Prosus & NeurIPS", d: "Prosus Ventures leads a $3M round; zGAN accepted at NeurIPS workshop." },
  { y: "2026", t: "Going global", d: "Partnerships in Japan and Türkiye, Mastercard Lighthouse, Lucid 3.0 and zEDGE in production." },
];

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative pl-10 md:pl-0">
      <div className="absolute bottom-0 left-3 top-0 w-px bg-white/10 md:left-1/2">
        <motion.div style={{ height: h }} className="w-full bg-gradient-to-b from-lime via-brand-2 to-brand" />
      </div>
      <div className="space-y-12">
        {items.map((it, i) => (
          <motion.div
            key={it.y}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`relative md:grid md:grid-cols-2 md:gap-16 ${i % 2 ? "" : "md:text-right"}`}
          >
            <span className="absolute -left-[33px] top-3 h-3 w-3 rounded-full bg-lime ring-4 ring-ink md:left-1/2 md:-translate-x-1/2" />
            <div className={i % 2 ? "md:col-start-2" : ""}>
              <p className="font-display text-5xl font-bold text-white/20">{it.y}</p>
              <p className="mt-1 font-display text-2xl font-bold">{it.t}</p>
              <p className="mt-2 text-white/60">{it.d}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
