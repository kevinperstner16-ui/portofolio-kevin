import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "./Reveal";
import { useReducedMotion } from "../hooks/useMediaQuery";

const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&01";

/** Titre de section : petit index « 01 / … » et titre qui se « décrypte » à l'arrivée. */
export function SectionHeading({ index, title, id }: { index: string; title: string; id?: string }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="kicker mb-3">{index}</p>
      <h2 id={id} className="text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-tight text-strong">
        <Scramble text={title} />
      </h2>
    </Reveal>
  );
}

export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!inView || reduce) return setShown(text);
    const queue = [...text].map((c, i) => ({ c, start: Math.floor(Math.random() * 10), end: Math.floor(Math.random() * 14) + 10 + i * 0.7 }));
    let frame = 0;
    let timer = 0;
    const tick = () => {
      let out = "";
      let done = 0;
      for (const q of queue) {
        if (q.c === " " || frame >= q.end) {
          out += q.c;
          done++;
        } else if (frame >= q.start) out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        else out += q.c;
      }
      setShown(out);
      frame++;
      if (done < queue.length) timer = window.setTimeout(tick, 28);
    };
    timer = window.setTimeout(tick, 150);
    return () => clearTimeout(timer);
  }, [inView, text, reduce]);

  // Le vrai texte pour les lecteurs d'écran, le texte brouillé seulement à l'écran
  return (
    <span ref={ref} aria-label={text} role="text">
      <span aria-hidden>{shown}</span>
    </span>
  );
}
