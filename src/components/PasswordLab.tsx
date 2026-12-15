import { AnimatePresence, motion } from "framer-motion";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { useLang } from "../lib/prefs";
import { analyzePassword, humanTime } from "../lib/password";
import { Reveal } from "./Reveal";
import { CheckIcon } from "./Icons";
import { cn } from "../lib/utils";

const COLORS = ["bg-danger", "bg-warn", "bg-warn", "bg-accent-2", "bg-accent"];
const TEXT = ["text-danger", "text-warn", "text-warn", "text-accent-2", "text-accent"];

/** Testeur de mot de passe : robustesse, temps pour le casser et règles CIS. Rien ne quitte le navigateur. */
export function PasswordLab() {
  const { d } = useLang();
  const p = d.pwd;
  const id = useId();
  const [pw, setPw] = useState("");
  const [visible, setVisible] = useState(false);
  const value = useDeferredValue(pw);
  const r = useMemo(() => analyzePassword(value), [value]);
  const empty = value.length === 0;

  return (
    <Reveal className="card spotlight mt-5 grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="kicker">{p.kicker}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-strong">{p.title}</h3>

        <label htmlFor={id} className="sr-only">
          {p.label}
        </label>
        <div className="terminal mt-6 flex items-center gap-2 px-4 py-3 font-mono text-[15px]">
          <span className="t-prompt flex-none">$</span>
          <input
            id={id}
            type={visible ? "text" : "password"}
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder={p.placeholder}
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="off"
            maxLength={128}
            className="min-w-0 flex-1 bg-transparent text-white caret-[#ff4d6d] outline-none placeholder:text-[#5b6675] focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-pressed={visible}
            className="flex-none rounded-md border border-white/15 px-2.5 py-1 text-xs text-[#8b98a9] transition-colors hover:border-[#ff4d6d] hover:text-[#ff4d6d]"
          >
            {visible ? p.hide : p.show}
          </button>
        </div>

        {/* Jauge en 5 segments */}
        <div className="mt-5 grid grid-cols-5 gap-1.5" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-2 overflow-hidden rounded-full bg-line">
              <motion.div
                className={cn("h-full origin-left rounded-full", COLORS[r.score])}
                initial={false}
                animate={{ scaleX: !empty && i <= r.score ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30, delay: i * 0.03 }}
              />
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-baseline justify-between gap-3 font-mono text-sm" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={empty ? "empty" : r.score}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className={cn("font-bold", empty ? "text-muted" : TEXT[r.score])}
            >
              {empty ? p.empty : p.levels[r.score]}
            </motion.span>
          </AnimatePresence>
          {!empty && <span className="text-muted">{Math.round(r.entropy)} bits</span>}
        </p>
        <p className="mt-6 font-mono text-xs text-muted">{p.privacy}</p>
      </div>

      <div className="flex flex-col justify-center gap-6">
        <div>
          <p className="text-sm text-muted">{p.crack}</p>
          <p className="mt-1 font-mono text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight text-strong">
            {empty ? "—" : humanTime(r.seconds, p.units, p.instant)}
          </p>
          <p className="mt-1 text-xs text-muted">{p.crackNote}</p>
        </div>
        <ul className="space-y-2">
          {(["length", "complexity", "common"] as const).map((k) => {
            const ok = !empty && r.checks[k];
            return (
              <li
                key={k}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm transition-colors duration-300",
                  ok ? "border-accent/30 bg-accent-soft text-strong" : "border-line text-muted",
                )}
              >
                <motion.span
                  className={cn(
                    "grid h-6 w-6 flex-none place-items-center rounded-md font-mono text-xs",
                    ok ? "bg-accent-soft text-accent" : "bg-line text-muted",
                  )}
                  animate={{ scale: ok ? [1, 1.25, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {ok ? <CheckIcon className="h-3.5 w-3.5" /> : "✕"}
                </motion.span>
                {p.checks[k]}
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
