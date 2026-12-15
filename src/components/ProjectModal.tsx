import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { cisDomains, type Project } from "../data/projects";
import { useLang } from "../lib/prefs";
import { setScrollLocked } from "../hooks/useLenis";
import { ProjectCover } from "./ProjectCover";
import { Rich } from "./Rich";
import { CheckIcon, ExternalIcon, GitHubIcon } from "./Icons";
import { EASE } from "../lib/utils";

/** Fenêtre de détail d'un projet. La vignette et le titre « voyagent » depuis la carte (layoutId). */
export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { d, t } = useLang();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      // Le focus clavier reste dans la fenêtre
      const f = [...panel.current.querySelectorAll<HTMLElement>("a[href], button")];
      const first = f[0],
        last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      setScrollLocked(false);
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { ease: EASE, duration: 0.5 } } };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation">
      <motion.div
        className="absolute inset-0 bg-[#06080c]/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.id}`}
        data-lenis-prevent
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-line bg-surface-solid p-5 shadow-2xl sm:rounded-3xl sm:p-8"
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98, transition: { duration: 0.2 } }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={d.aria.close}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-surface-solid text-lg transition-[color,border-color,rotate] duration-300 hover:rotate-90 hover:border-accent hover:text-accent"
        >
          ✕
        </button>

        <ProjectCover project={project} big className="h-44 sm:h-56" />

        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.06, delayChildren: 0.15 }}>
          <motion.p variants={item} className="kicker mt-6">
            {t(project.kicker)}
          </motion.p>
          <motion.h3 layoutId={`title-${project.id}`} id={`modal-title-${project.id}`} className="mt-2 text-3xl font-bold tracking-tight text-strong">
            {t(project.title)}
          </motion.h3>

          {project.badges && (
            <motion.div variants={item} className="mt-4 flex flex-wrap gap-2">
              {project.badges.map((b, i) => (
                <span key={i} className={`badge ${i === 0 ? "badge-live" : ""}`}>
                  {i === 0 && <span className="live-dot" />}
                  {t(b)}
                </span>
              ))}
            </motion.div>
          )}

          <motion.p variants={item} className="mt-5 leading-relaxed text-muted">
            <Rich text={t(project.summary)} />
          </motion.p>

          <motion.h4 variants={item} className="kicker mt-7">
            {d.projects.what}
          </motion.h4>
          <ul className="mt-3 space-y-2.5">
            {project.details.map((x, i) => (
              <motion.li variants={item} key={i} className="flex gap-3 leading-relaxed">
                <CheckIcon className="mt-1 h-4 w-4 flex-none text-accent" />
                <span>
                  <Rich text={t(x)} />
                </span>
              </motion.li>
            ))}
          </ul>

          {project.id === "cis" && (
            <motion.div variants={item} className="terminal mt-7 p-5">
              <p className="mb-3 font-mono text-sm text-[#3ab8ff]">{d.projects.scope}</p>
              <ul className="grid gap-x-6 gap-y-1.5 font-mono text-[12.5px] sm:grid-cols-2">
                {cisDomains.map((dom, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.04 }}
                    className="text-[#e6edf3]"
                  >
                    <span className="t-ok">[ OK ]</span> {t(dom)}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}

          <motion.h4 variants={item} className="kicker mt-7">
            {d.projects.tech}
          </motion.h4>
          <motion.div variants={item} className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </motion.div>

          {(project.links?.demo || project.links?.code) && (
            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
              {project.links.demo && (
                <a className="btn btn-primary group" href={project.links.demo} target="_blank" rel="noreferrer">
                  {d.projects.site}
                  <ExternalIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              {project.links.code && (
                <a className="btn btn-ghost" href={project.links.code} target="_blank" rel="noreferrer">
                  <GitHubIcon className="h-4 w-4" />
                  {d.projects.code}
                </a>
              )}
            </motion.div>
          )}
          {project.note && (
            <motion.p variants={item} className="mt-6 font-mono text-xs text-muted">
              {t(project.note)}
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
