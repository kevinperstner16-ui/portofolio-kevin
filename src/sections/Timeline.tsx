import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline, type TimelineItem } from "../data/timeline";
import { useLang } from "../lib/prefs";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";
import { Rich } from "../components/Rich";
import { CheckIcon } from "../components/Icons";
import { cn } from "../lib/utils";

gsap.registerPlugin(ScrollTrigger);

const KIND_ICON: Record<TimelineItem["kind"], string> = { work: "</>", school: "edu", cert: "★" };

/** Parcours : une ligne verticale qui se dessine au scroll, et chaque point s'allume quand elle l'atteint. */
export function Timeline({ reduce }: { reduce: boolean }) {
  const { d, t, lang } = useLang();
  const listRef = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-line]", { scaleY: 1 });
        list.querySelectorAll("[data-dot]").forEach((el) => el.classList.add("is-on"));
        return;
      }
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: 0.5 } });
      gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((dot) => {
        ScrollTrigger.create({ trigger: dot, start: "top 65%", toggleClass: { targets: dot, className: "is-on" } });
      });
    }, list);
    return () => ctx.revert();
  }, [reduce, lang]);

  return (
    <section id="path" aria-labelledby="path-title" className="container-x scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="path-title" index={d.sections.path.idx} title={d.sections.path.title} />

      <ol ref={listRef} className="relative ml-2 space-y-8 md:ml-[11.5rem]">
        {/* Rail + trait qui se remplit */}
        <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded bg-line" />
        <span aria-hidden data-line className="absolute bottom-2 left-[7px] top-2 w-0.5 origin-top rounded bg-gradient-to-b from-accent to-accent-2" />

        {timeline.map((item, i) => (
          <li key={i} className="relative pl-10 md:pl-12">
            <span
              data-dot
              aria-hidden
              className={cn(
                "group/dot absolute left-0 top-6 grid h-4 w-4 place-items-center rounded-full border-2 border-line-strong bg-bg transition-[border-color,transform] duration-500 [&.is-on]:scale-110 [&.is-on]:border-accent",
              )}
            >
              <span className="h-1.5 w-1.5 scale-0 rounded-full bg-accent transition-transform duration-500 group-[.is-on]/dot:scale-100" />
            </span>

            <p className="mb-2 font-mono text-sm text-accent md:absolute md:-left-[11.5rem] md:top-5 md:mb-0 md:w-[9.5rem] md:text-right">{t(item.date)}</p>

            <Reveal y={20}>
              <TiltCard max={4} className={cn("card p-5 sm:p-6", item.major && "border-accent/30")}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid h-8 min-w-8 place-items-center rounded-lg bg-accent-soft px-2 font-mono text-[11px] text-accent" aria-hidden>
                    {KIND_ICON[item.kind]}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-strong">{t(item.title)}</h3>
                  {item.badge && (
                    <span className="badge badge-live">
                      <span className="live-dot" />
                      {t(item.badge)}
                    </span>
                  )}
                </div>
                {item.meta && (
                  <p className="mt-2 text-sm text-muted">
                    <Rich text={t(item.meta)} />
                  </p>
                )}
                {item.text && (
                  <p className="mt-3 leading-relaxed">
                    <Rich text={t(item.text)} />
                  </p>
                )}
                {item.bullets && (
                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 leading-relaxed">
                        <CheckIcon className="mt-1 h-4 w-4 flex-none text-accent" />
                        <span>
                          <Rich text={t(b)} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
