import { AnimatePresence, LayoutGroup, motion, useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { cisDomains, projects, type Project } from "../data/projects";
import { useLang } from "../lib/prefs";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";
import { ProjectCover } from "../components/ProjectCover";
import { ProjectModal } from "../components/ProjectModal";
import { Rich } from "../components/Rich";
import { ArrowIcon } from "../components/Icons";
import { cn } from "../lib/utils";

export function Projects({ reduce }: { reduce: boolean }) {
  const { d } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => setOpenId(null), []);
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const open = projects.find((p) => p.id === openId);

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="projects-title" index={d.sections.projects.idx} title={d.sections.projects.title} />

      <LayoutGroup>
        {featured && <FeaturedCard project={featured} hidden={openId === featured.id} onOpen={() => setOpenId(featured.id)} reduce={reduce} />}

        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {others.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={p} hidden={openId === p.id} onOpen={() => setOpenId(p.id)} />
            </Reveal>
          ))}
        </ul>

        <AnimatePresence>{open && <ProjectModal key={open.id} project={open} onClose={close} />}</AnimatePresence>
      </LayoutGroup>
    </section>
  );
}

/** Carte d'un projet. Toute la carte ouvre le détail ; le vrai bouton sert au clavier et aux lecteurs d'écran. */
function ProjectCard({ project, hidden, onOpen }: { project: Project; hidden: boolean; onOpen: () => void }) {
  const { d, t } = useLang();
  return (
    <TiltCard className="card group h-full cursor-pointer p-4" onClick={onOpen} data-cursor="link">
      {hidden ? <div className="h-44 rounded-xl" /> : <ProjectCover project={project} className="h-44" />}
      <div className="px-2 pb-2 pt-5">
        <p className="kicker">{t(project.kicker)}</p>
        {hidden ? (
          <h3 className="mt-2 text-2xl font-bold tracking-tight opacity-0">{t(project.title)}</h3>
        ) : (
          <motion.h3 layoutId={`title-${project.id}`} className="mt-2 text-2xl font-bold tracking-tight text-strong">
            {t(project.title)}
          </motion.h3>
        )}
        <p className="mt-3 leading-relaxed text-muted">
          <Rich text={t(project.summary)} />
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          aria-haspopup="dialog"
          className="mt-6 inline-flex items-center gap-2 font-mono text-sm font-medium text-accent"
        >
          {d.projects.open} <span className="sr-only">: {t(project.title)}</span>
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </button>
      </div>
    </TiltCard>
  );
}

/** Le projet phare, en grand, avec la liste des domaines CIS qui passent en [ OK ]. */
function FeaturedCard({ project, hidden, onOpen, reduce }: { project: Project; hidden: boolean; onOpen: () => void; reduce: boolean }) {
  const { d, t } = useLang();
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(listRef, { once: true, amount: 0.4 });
  const [done, setDone] = useState(0);

  // Les domaines passent en [ OK ] un par un
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setDone(cisDomains.length);
    const iv = setInterval(() => setDone((n) => (n >= cisDomains.length ? (clearInterval(iv), n) : n + 1)), 120);
    return () => clearInterval(iv);
  }, [inView, reduce]);

  return (
    <Reveal>
      <TiltCard className="card group cursor-pointer overflow-hidden border-accent/25 p-4 sm:p-6" max={3} onClick={onOpen} data-cursor="link">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col">
            {hidden ? <div className="h-40 rounded-xl sm:h-48" /> : <ProjectCover project={project} big className="h-40 sm:h-48" />}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.badges?.map((b, i) => (
                <span key={i} className={cn("badge", i === 0 && "badge-live")}>
                  {i === 0 && <span className="live-dot" />}
                  {t(b)}
                </span>
              ))}
            </div>
            <p className="kicker mt-6">{t(project.kicker)}</p>
            {hidden ? (
              <h3 className="mt-2 text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold leading-tight opacity-0">{t(project.title)}</h3>
            ) : (
              <motion.h3 layoutId={`title-${project.id}`} className="mt-2 text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold leading-tight tracking-tight text-strong">
                {t(project.title)}
              </motion.h3>
            )}
            <p className="mt-4 leading-relaxed text-muted">
              <Rich text={t(project.summary)} />
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                aria-haspopup="dialog"
                className="btn btn-primary group/btn"
              >
                {d.projects.open}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </button>
              {project.note && <span className="font-mono text-xs text-muted">{t(project.note)}</span>}
            </div>
          </div>

          <div className="terminal self-start p-5">
            <p className="mb-3 font-mono text-sm text-[#3ab8ff]">{d.projects.scope}</p>
            <ul ref={listRef} className="space-y-1.5 font-mono text-[12.5px]">
              {cisDomains.map((dom, i) => (
                <li key={i} className="flex gap-2 text-[#e6edf3]">
                  <span className={cn("w-[6.5ch] flex-none transition-colors duration-300", i < done ? "text-[#ff4d6d]" : "text-[#8b98a9]")}>
                    {i < done ? "[ OK ]" : "[ .. ]"}
                  </span>
                  <span className={cn("transition-opacity duration-300", i < done ? "opacity-100" : "opacity-45")}>{t(dom)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}
