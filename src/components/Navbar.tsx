import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { useLang } from "../lib/prefs";
import { useScrollDirection } from "../hooks/useScrollDirection";
import { useActiveSection } from "../hooks/useActiveSection";
import { scrollToTarget, setScrollLocked } from "../hooks/useLenis";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { EASE, cn } from "../lib/utils";

const IDS = ["about", "projects", "impact", "skills", "path", "shell", "contact"] as const;

/** Menu du haut : se cache quand on descend, revient quand on remonte, et souligne la section visible. */
export function Navbar() {
  const { d } = useLang();
  const { dir, atTop } = useScrollDirection();
  const active = useActiveSection(IDS as unknown as string[]);
  const [open, setOpen] = useState(false);
  const hidden = dir === "down" && !open;

  useEffect(() => {
    setScrollLocked(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(`#${id}`);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
          atTop && !open ? "border-b border-transparent" : "border-b border-line bg-bg/75 backdrop-blur-xl",
        )}
      >
        <div className="container-x flex h-[68px] items-center gap-3">
          <a href="#top" onClick={(e) => go(e, "top")} aria-label={d.aria.top} className="group mr-auto flex items-center font-mono text-sm font-bold">
            <span className="text-accent transition-colors group-hover:text-accent-2">kevin@perstner</span>
            <span className="text-muted">:~$</span>
            <span className="caret ml-1" aria-hidden />
            <span className="sr-only"> · {d.aria.top}</span>
          </a>

          <nav aria-label={d.aria.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "relative block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active === id ? "text-strong" : "text-muted hover:text-text",
                    )}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-lg border border-accent/30 bg-accent-soft"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {d.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line-strong lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.aria.menuClose : d.aria.menuOpen}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <motion.span className="absolute left-0 top-0 h-0.5 w-5 rounded bg-current" animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="absolute bottom-0 left-0 h-0.5 w-5 rounded bg-current" animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </motion.header>

      {/* Menu plein écran sur mobile */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label={d.aria.mainNav}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.15 } }}
          >
            <ul className="space-y-2">
              {IDS.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.05 + i * 0.05, ease: EASE, duration: 0.5 } }}
                  exit={{ opacity: 0, x: 20, transition: { delay: (IDS.length - i) * 0.02 } }}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    className={cn("flex items-baseline gap-4 py-2 text-4xl font-bold", active === id ? "text-accent" : "text-strong")}
                  >
                    <span className="font-mono text-sm text-muted">0{i + 1}</span>
                    {d.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
