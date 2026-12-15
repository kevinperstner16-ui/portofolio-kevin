import { motion } from "framer-motion";
import { useLang } from "../lib/prefs";

/** Bascule FR / EN avec une pastille qui glisse. */
export function LangToggle() {
  const { lang, toggleLang, d } = useLang();
  return (
    <button
      type="button"
      onClick={toggleLang}
      className="relative flex h-10 items-center rounded-xl border border-line-strong p-1 font-mono text-xs font-bold transition-colors hover:border-accent"
    >
      {(["fr", "en"] as const).map((l) => (
        <span
          key={l}
          className={`relative z-10 grid h-full w-8 place-items-center rounded-lg transition-colors ${lang === l ? "text-accent-ink" : "text-muted"}`}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-lg bg-accent"
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
          )}
          {l.toUpperCase()}
        </span>
      ))}
      <span className="sr-only">{d.aria.langSwitch}</span>
    </button>
  );
}
