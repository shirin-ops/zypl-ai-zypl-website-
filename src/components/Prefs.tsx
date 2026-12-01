"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import ru from "@/lib/i18n/ru";

type Lang = "en" | "ru";
type Theme = "light" | "dark";
type Ctx = { lang: Lang; theme: Theme; setLang: (l: Lang) => void; setTheme: (t: Theme) => void; t: (s: string) => string };
const PrefsCtx = createContext<Ctx>({ lang: "en", theme: "light", setLang: () => {}, setTheme: () => {}, t: (s) => s });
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
  const originals = useRef(new Map<Node, string>());
  const attrOriginals = useRef(new Map<Element, Record<string, string>>());

  useEffect(() => {
    if (read("zypl-lang") === "ru") setLangState("ru");
    setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.classList.toggle("dark", t === "dark");
    store("zypl-theme", t);
  }, []);
  const setLang = useCallback((l: Lang) => { setLangState(l); store("zypl-lang", l); }, []);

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
  return <PrefsCtx.Provider value={{ lang, theme, setLang, setTheme, t }}>{children}</PrefsCtx.Provider>;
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
