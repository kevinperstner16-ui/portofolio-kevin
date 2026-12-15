import { useLayoutEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "../data/profile";
import { useLang } from "../lib/prefs";
import { useCountUp } from "../hooks/useCountUp";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";
import { Rich } from "../components/Rich";
import type { T } from "../data/types";

gsap.registerPlugin(ScrollTrigger);

export function About({ reduce }: { reduce: boolean }) {
  const { d, t } = useLang();
  const section = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const text = t(profile.about);

  // Avatar en parallax : il monte moins vite que la page
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const avatarY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const glowY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);

  // Texte révélé mot par mot au fil du scroll (GSAP ScrollTrigger)
  useLayoutEffect(() => {
    if (reduce || !textRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: textRef.current, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    }, textRef);
    return () => ctx.revert();
  }, [text, reduce]);

  return (
    <section ref={section} id="about" aria-labelledby="about-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="about-title" index={d.sections.about.idx} title={d.sections.about.title} />

      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <motion.div style={{ y: avatarY }} className="relative mx-auto w-full max-w-sm">
          <motion.div
            aria-hidden
            style={{ y: glowY }}
            className="absolute -inset-6 -z-10 rounded-[32px] bg-[radial-gradient(circle_at_30%_20%,var(--accent-soft),transparent_60%)] blur-2xl"
          />
          <TiltCard className="card group overflow-hidden p-0" max={10}>
            {profile.photo ? (
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}${profile.photo}`}
                  alt={`${profile.firstName} ${profile.lastName}`}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06080c]/90 to-transparent px-5 pb-4 pt-12 font-mono text-sm text-[#e6edf3]">
                  <span className="text-[#ff4d6d]">$</span> {d.about.avatarCaption} → kevin.perstner
                  <span className="caret" aria-hidden />
                </p>
              </div>
            ) : (
              <div className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-[linear-gradient(160deg,var(--surface-solid),var(--bg))]">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:28px_28px]"
                />
                <div className="relative text-center">
                  <p className="font-mono text-[6.5rem] font-bold leading-none text-accent">
                    &gt;<span className="animate-[blink_1s_steps(1)_infinite]">_</span>
                  </p>
                  <p className="mt-4 font-mono text-sm text-muted">
                    $ {d.about.avatarCaption} → <span className="text-strong">kevin.perstner</span>
                  </p>
                </div>
              </div>
            )}
            <ul className="divide-y divide-line border-t border-line font-mono text-sm">
              {profile.facts.map((f) => (
                <li key={t(f.k)} className="flex justify-between gap-4 px-5 py-3">
                  <span className="text-accent">{t(f.k)}</span>
                  <span className="text-right text-text">{t(f.v)}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        </motion.div>

        <div>
          <p ref={textRef} className="text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-[1.4] tracking-tight text-strong">
            {text.split(" ").map((w, i) => (
              <span key={`${w}-${i}`} data-word className="inline">
                {w}{" "}
              </span>
            ))}
          </p>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
            <span className="badge badge-live">
              <span className="live-dot" />
              {t(profile.status)}
            </span>
          </Reveal>
        </div>
      </div>

      <ul aria-label={d.aria.stats} className="mt-20 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {profile.stats.map((s, i) => (
          <Stat key={i} index={i} value={s.value} display={s.display} label={s.label} reduce={reduce} />
        ))}
      </ul>
    </section>
  );
}

function Stat({ value, display, label, index, reduce }: { value?: number; display?: string; label: T; index: number; reduce: boolean }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const n = useCountUp(value ?? 0, inView, reduce);
  const highlight = value === undefined;
  return (
    <Reveal as="li" delay={index * 0.08}>
      <TiltCard className={`card h-full p-6 md:p-7 ${highlight ? "border-accent/40 bg-accent-soft" : ""}`} max={6}>
        <div ref={ref}>
          <p className={`font-mono text-[clamp(2rem,4vw,2.8rem)] font-bold leading-none tabular-nums ${highlight ? "text-accent" : "text-strong"}`}>
            {display ?? n}
          </p>
          <p className="mt-3 text-sm leading-snug text-muted">
            <Rich text={t(label)} />
          </p>
        </div>
      </TiltCard>
    </Reveal>
  );
}
