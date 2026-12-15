import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { profile } from "../data/profile";
import { useLang, useTheme } from "../lib/prefs";
import { useIsTouch, useMediaQuery } from "../hooks/useMediaQuery";
import { scrollToTarget } from "../hooks/useLenis";
import { SplitText } from "../components/SplitText";
import { Magnetic } from "../components/Magnetic";
import { TiltCard } from "../components/TiltCard";
import { Rich } from "../components/Rich";
import { TypedRole } from "../components/TypedRole";
import { HeroTerminal } from "../components/HeroTerminal";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "../components/Icons";
import { EASE } from "../lib/utils";

// La 3D n'est téléchargée que si elle doit s'afficher
const HeroScene = lazy(() => import("../three/HeroScene"));

export function Hero({ ready, reduce }: { ready: boolean; reduce: boolean }) {
  const { d, t } = useLang();
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const touch = useIsTouch();
  const wide = useMediaQuery("(min-width: 1024px)");
  const want3D = wide && !touch && !reduce;
  const [load3D, setLoad3D] = useState(false);
  const [glitch, setGlitch] = useState(false);

  // Le contenu remonte et s'efface un peu quand on quitte le hero
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);
  const termY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -30]);

  // La 3D se charge quand le navigateur a fini le plus important
  useEffect(() => {
    if (!want3D || !ready) return;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 300));
    const id = ric(() => setLoad3D(true));
    return () => (window.cancelIdleCallback ?? clearTimeout)(id as number);
  }, [want3D, ready]);

  // Glitch ponctuel sur le nom
  useEffect(() => {
    if (reduce || !ready) return;
    const iv = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 380);
    }, 4200);
    return () => clearInterval(iv);
  }, [reduce, ready]);

  const show = ready ? "show" : "hide";
  const fade = {
    hide: { opacity: 0, y: 24 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.5 + i * 0.1 } }),
  };

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center pb-20 pt-28 lg:pt-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.p variants={fade} custom={0} initial="hide" animate={show} className="badge badge-live">
            <span className="live-dot" />
            {t(profile.status)}
          </motion.p>

          <h1 className="mt-7 text-[clamp(3.2rem,9vw,6.6rem)] font-bold leading-[0.92] tracking-[-0.035em] text-strong">
            {ready ? <SplitText text={profile.firstName} delay={0.05} stagger={0.05} /> : <span className="opacity-0">{profile.firstName}</span>}
            <br />
            <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className={`glitch ${glitch ? "glitching" : ""}`}
                data-text={profile.lastName}
                initial={{ y: "105%" }}
                animate={{ y: ready ? "0%" : "105%" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
              >
                {profile.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.div variants={fade} custom={1} initial="hide" animate={show}>
            <TypedRole start={ready} reduce={reduce} />
          </motion.div>

          <motion.p variants={fade} custom={2} initial="hide" animate={show} className="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-muted">
            <Rich text={t(profile.heroText)} />
          </motion.p>

          <motion.div variants={fade} custom={3} initial="hide" animate={show} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#projects");
                }}
                className="btn btn-primary group"
              >
                {d.hero.cta}
                <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#contact");
                }}
                className="btn btn-ghost"
              >
                {d.hero.contact}
              </a>
            </Magnetic>
            <Magnetic strength={0.45}>
              <a className="btn btn-ghost btn-icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
            </Magnetic>
            <Magnetic strength={0.45}>
              <a className="btn btn-ghost btn-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative"
          style={{ y: termY }}
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.6 }}
        >
          {/* Sphère 3D derrière le terminal (ordinateur seulement) */}
          {load3D && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-24 -z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease: EASE }}
            >
              <Suspense fallback={null}>
                <HeroScene active={inView} theme={theme} />
              </Suspense>
            </motion.div>
          )}
          <TiltCard max={6} lift={0} className="rounded-[14px]">
            <HeroTerminal start={ready} reduce={reduce} />
          </TiltCard>
        </motion.div>
      </div>

      {/* Indicateur « défiler » */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget("#about");
        }}
        aria-label={d.hero.scroll}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.6 }}
      >
        {d.hero.scroll}
        <span className="relative h-10 w-[22px] rounded-full border border-line-strong">
          <motion.span
            className="absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 rounded bg-accent"
            animate={reduce ? {} : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
