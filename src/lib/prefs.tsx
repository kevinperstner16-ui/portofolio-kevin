import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { fr, type Dict } from "../data/i18n/fr";
import { en } from "../data/i18n/en";
import type { Lang, T } from "../data/types";

/* ---------------- Langue ---------------- */

type LangCtx = { lang: Lang; d: Dict; t: (v: T | string) => string; setLang: (l: Lang) => void; toggleLang: () => void };
const LangContext = createContext<LangCtx | null>(null);

function detectLang(): Lang {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "fr" || param === "en") return param;
  const saved = localStorage.getItem("kp-lang");
  if (saved === "fr" || saved === "en") return saved;
  return (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
}

/* ---------------- Thème ---------------- */

type Theme = "dark" | "light";
type ThemeCtx = { theme: Theme; toggleTheme: (origin?: { x: number; y: number }) => void };
const ThemeContext = createContext<ThemeCtx | null>(null);

/* ---------------- Notification (toast) ---------------- */

type ToastCtx = { toast: string | null; showToast: (msg: string) => void };
const ToastContext = createContext<ToastCtx | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === "light" ? "light" : "dark"));
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("kp-lang", lang);
  }, [lang]);

  const t = useCallback((v: T | string) => (typeof v === "string" ? v : v[lang]), [lang]);
  const langValue = useMemo<LangCtx>(
    () => ({ lang, d: lang === "en" ? en : fr, t, setLang: setLangState, toggleLang: () => setLangState((l) => (l === "fr" ? "en" : "fr")) }),
    [lang, t],
  );

  const toggleTheme = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f5f7fa" : "#06080c");
      localStorage.setItem("kp-theme", next);
      setTheme(next);
    };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cercle qui s'agrandit depuis le bouton (View Transitions), sinon changement direct
    if (!document.startViewTransition || reduce || !origin) return apply();
    const r = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${r}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 550, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <LangContext.Provider value={langValue}>
      <ThemeContext.Provider value={useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])}>
        <ToastContext.Provider value={useMemo(() => ({ toast, showToast }), [toast, showToast])}>{children}</ToastContext.Provider>
      </ThemeContext.Provider>
    </LangContext.Provider>
  );
}

function need<C>(c: C | null, name: string): C {
  if (!c) throw new Error(`${name} doit être utilisé dans <PrefsProvider>`);
  return c;
}
export const useLang = () => need(useContext(LangContext), "useLang");
export const useTheme = () => need(useContext(ThemeContext), "useTheme");
export const useToast = () => need(useContext(ToastContext), "useToast");
