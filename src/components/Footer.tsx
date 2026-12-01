import Link from "next/link";
import Logo from "./Logo";

const cols = [
  { title: "Products", links: [["Lucid", "/products/lucid"], ["zypl.admin", "/products/zadmin"], ["zGAN & zEDGE", "/products/synthetic-data"], ["Try the Lucid demo", "/products/lucid#demo"]] },
  { title: "Company", links: [["About us", "/about"], ["Careers", "/careers"], ["News", "/news"], ["Contact", "/contact"]] },
  { title: "Research", links: [["R&D", "/research"], ["Publications", "/research#publications"], ["Roadmap", "/research#roadmap"], ["AI Lab", "https://zehnlab.ai/"]] },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm text-white/60">AI decisioning for banks, lenders and governments — built on synthetic data that prepares models for futures their history never saw.</p>
            <a href="mailto:info@zypl.ai" className="mt-6 inline-block text-sm font-semibold text-lime hover:underline">info@zypl.ai</a>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">{c.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map(([l, h]) => (
                  <li key={l}><Link href={h} className="text-white/80 transition hover:text-white">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-6 border-t border-white/10 pt-8 text-sm text-white/50 md:grid-cols-3">
          <p><span className="text-white/80">Dubai, UAE</span><br />Unit 906, Level 09, Innovation One, DIFC</p>
          <p><span className="text-white/80">Dushanbe, Tajikistan</span><br />Ayni street, 50/51</p>
          <div className="md:text-right">
            <a href="https://www.linkedin.com/company/zyplai/" className="text-white/80 hover:text-white">LinkedIn</a>
            <p className="mt-2">© {new Date().getFullYear()} zypl.ai. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
