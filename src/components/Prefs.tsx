"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import ru from "@/lib/i18n/ru";

type Lang = "en" | "ru";
type Theme = "light" | "dark";
export type Audience = "business" | "tech";
type Ctx = { lang: Lang; theme: Theme; audience: Audience | null; setLang: (l: Lang) => void; setTheme: (t: Theme) => void; setAudience: (a: Audience) => void; t: (s: string) => string };
const PrefsCtx = createContext<Ctx>({ lang: "en", theme: "light", audience: null, setLang: () => {}, setTheme: () => {}, setAudience: () => {}, t: (s) => s });
export const usePrefs = () => useContext(PrefsCtx);

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const MONTHS: Record<string, string> = { jan: "января", feb: "февраля", mar: "марта", apr: "апреля", may: "мая", jun: "июня", jul: "июля", aug: "августа", sep: "сентября", oct: "октября", nov: "ноября", dec: "декабря" };
const translate = (s: string): string | undefined => {
  const k = norm(s);
  if (ru[k]) return ru[k];
  const d = k.match(/^(\d{1,2}) ([A-Za-z]{3,9}) (\d{4})$/); // "15 September 2026" / "15 Sept 2026"
  if (d && MONTHS[d[2].slice(0, 3).toLowerCase()]) return `${d[1]} ${MONTHS[d[2].slice(0, 3).toLowerCase()]} ${d[3]}`;
  return undefined;
};
const ATTRS = ["placeholder", "aria-label", "title", "alt"];

function store(k: string, v: string) { try { localStorage.setItem(k, v); } catch {} }
function read(k: string) { try { return localStorage.getItem(k); } catch { return null; } }

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");
  const [audience, setAudienceState] = useState<Audience | null>(null);
  const originals = useRef(new Map<Node, string>());
  const attrOriginals = useRef(new Map<Element, Record<string, string>>());

  useEffect(() => {
    if (read("zypl-lang") === "ru") setLangState("ru");
    setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
    // ?for=tech | ?for=business wins (shareable links), then the saved choice
    const q = new URLSearchParams(window.location.search).get("for");
    const fromUrl = q === "tech" || q === "business" ? (q as Audience) : null;
    const saved = read("zypl-audience");
    const a = fromUrl ?? (saved === "tech" || saved === "business" ? (saved as Audience) : null);
    if (a) { setAudienceState(a); if (fromUrl) store("zypl-audience", fromUrl); }
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.classList.toggle("dark", t === "dark");
    store("zypl-theme", t);
  }, []);
  const setLang = useCallback((l: Lang) => { setLangState(l); store("zypl-lang", l); }, []);
  const setAudience = useCallback((a: Audience) => {
    setAudienceState(a);
    store("zypl-audience", a);
    document.documentElement.dataset.audience = a;
    document.querySelector("main")?.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
  }, []);

  // DOM translation layer: swaps known English strings for Russian, and restores them on switch back.
  useEffect(() => {
    document.documentElement.lang = lang;
    const textMap = originals.current;
    const attrMap = attrOriginals.current;
    if (lang === "en") {
      textMap.forEach((orig, node) => { if (node.isConnected) node.nodeValue = orig; });
      attrMap.forEach((orig, el) => { if (el.isConnected) Object.entries(orig).forEach(([a, v]) => el.setAttribute(a, v)); });
      textMap.clear(); attrMap.clear();
      return;
    }
    let applying = false;
    const doNode = (n: Node) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const v = n.nodeValue || "";
        if (!v.trim()) return;
        const p = n.parentElement;
        if (p && (p.closest("script,style,pre,code,[data-no-i18n]"))) return;
        const tr = translate(v);
        if (tr) {
          const lead = v.match(/^\s*/)?.[0] ?? "";
          const trail = v.match(/\s*$/)?.[0] ?? "";
          textMap.set(n, v);
          n.nodeValue = lead + tr + trail;
        }
        return;
      }
      if (n.nodeType === Node.ELEMENT_NODE) {
        const el = n as Element;
        if (el.matches("script,style,pre,code,[data-no-i18n]")) return;
        for (const a of ATTRS) {
          const v = el.getAttribute(a);
          const tr = v && translate(v);
          if (tr) {
            const o = attrMap.get(el) || {};
            if (!(a in o)) o[a] = v!;
            attrMap.set(el, o);
            el.setAttribute(a, tr);
          }
        }
        n.childNodes.forEach(doNode);
      }
    };
    const run = (root: Node) => { applying = true; doNode(root); applying = false; };
    run(document.body);
    const mo = new MutationObserver((muts) => {
      if (applying) return;
      applying = true;
      for (const m of muts) {
        if (m.type === "characterData") doNode(m.target);
        else if (m.type === "attributes") doNode(m.target);
        else m.addedNodes.forEach(doNode);
      }
      applying = false;
    });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    return () => mo.disconnect();
  }, [lang]);

  const t = useCallback((s: string) => (lang === "ru" ? translate(s) ?? s : s), [lang]);
  return <PrefsCtx.Provider value={{ lang, theme, audience, setLang, setTheme, setAudience, t }}>{children}</PrefsCtx.Provider>;
}

export function PrefsToggles({ onDark }: { onDark: boolean }) {
  const { lang, setLang, theme, setTheme } = usePrefs();
  const base = onDark ? "border-white/20 text-white" : "border-ink/15 text-ink";
  return (
    <div className="flex items-center gap-1.5" data-no-i18n>
      <div className={`flex items-center rounded-full border p-0.5 text-xs font-semibold ${base}`} role="group" aria-label="Language">
        {(["en", "ru"] as Lang[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`rounded-full px-2.5 py-1 uppercase transition ${lang === l ? (onDark ? "bg-white text-ink" : "bg-ink text-white") : "opacity-60 hover:opacity-100"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className={`grid h-9 w-9 place-items-center rounded-full border transition hover:scale-105 ${base}`}
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );
}

/** Renders the business or the technical variant of a block (business is the default and what search engines see). */
export function Aud({ business, tech }: { business: React.ReactNode; tech: React.ReactNode }) {
  const { audience } = usePrefs();
  return <>{audience === "tech" ? tech : business}</>;
}
export function ForTech({ children }: { children: React.ReactNode }) {
  const { audience } = usePrefs();
  return audience === "tech" ? <>{children}</> : null;
}
export function ForBusiness({ children }: { children: React.ReactNode }) {
  const { audience } = usePrefs();
  return audience === "tech" ? null : <>{children}</>;
}

export function AudienceToggle({ onDark }: { onDark: boolean }) {
  const { audience, setAudience, t } = usePrefs();
  const cur = audience ?? "business";
  const base = onDark ? "border-white/20 text-white" : "border-ink/15 text-ink";
  return (
    <div className={`hidden items-center rounded-full border p-0.5 text-xs font-semibold md:flex ${base}`} role="group" aria-label={t("Site view")} data-no-i18n>
      {(["business", "tech"] as Audience[]).map((a) => (
        <button
          key={a}
          onClick={() => setAudience(a)}
          aria-pressed={cur === a}
          title={a === "business" ? t("Business view") : t("Technical view")}
          className={`rounded-full px-2.5 py-1 transition ${cur === a ? (onDark ? "bg-white text-ink" : "bg-ink text-white") : "opacity-60 hover:opacity-100"}`}
        >
          {a === "business" ? t("Business") : t("Tech")}
        </button>
      ))}
    </div>
  );
}
