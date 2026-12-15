import { motion, type Variants } from "framer-motion";
import { languages, qualities, skillGroups } from "../data/skills";
import { useLang } from "../lib/prefs";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";
import { EASE } from "../lib/utils";

// Les badges apparaissent en cascade (stagger)
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } };
const chip: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { ease: EASE, duration: 0.5 } },
};

/** Badge de compétence : se soulève et s'incline au survol, avec une lueur (opacité seulement). */
function Chip({ children }: { children: string }) {
  return (
    <motion.li
      variants={chip}
      whileHover={{ y: -3, rotate: -2, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      className="group/chip relative rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-text"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-lg border border-accent opacity-0 shadow-[0_0_22px_-4px_var(--accent)] transition-opacity duration-300 group-hover/chip:opacity-100"
      />
      <span className="relative transition-colors group-hover/chip:text-accent">{children}</span>
    </motion.li>
  );
}

export function Skills() {
  const { d, t } = useLang();

  return (
    <section id="skills" aria-labelledby="skills-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="skills-title" index={d.sections.skills.idx} title={d.sections.skills.title} />

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.id} delay={(gi % 2) * 0.1}>
            <TiltCard className="card h-full p-6 sm:p-7" max={5}>
              <h3 className="flex items-center gap-3 text-xl font-bold text-strong">
                <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-accent-soft px-2 font-mono text-sm text-accent">{g.icon}</span>
                {t(g.title)}
              </h3>
              <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="mt-6 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <Chip key={t(it)}>{t(it)}</Chip>
                ))}
              </motion.ul>
            </TiltCard>
          </Reveal>
        ))}

        <Reveal delay={0.1}>
          <TiltCard className="card h-full p-6 sm:p-7" max={5}>
            <h3 className="flex items-center gap-3 text-xl font-bold text-strong">
              <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-accent-soft px-2 font-mono text-sm text-accent">Aa</span>
              {d.skills.languages}
            </h3>
            <ul className="mt-6 space-y-5">
              {languages.map((l, i) => (
                <li key={t(l.name)}>
                  <div className="flex justify-between text-sm">
                    <span>{t(l.name)}</span>
                    <span className="font-mono text-accent">{t(l.level)}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" role="presentation">
                    <motion.div
                      className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-accent-2"
                      style={{ width: `${l.pct}%` }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.12 }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <p className="kicker mb-4">{d.skills.qualities}</p>
        <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap gap-2">
          {qualities.map((q) => (
            <Chip key={t(q)}>{t(q)}</Chip>
          ))}
        </motion.ul>
      </Reveal>
    </section>
  );
}
