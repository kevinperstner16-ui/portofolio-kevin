import { profile } from "../data/profile";
import { useLang } from "../lib/prefs";

/** Bandeau de mots-clés qui défile en continu (pause au survol). */
export function Marquee() {
  const { lang } = useLang();
  const words = profile.marquee[lang];
  return (
    <div
      aria-hidden
      className="marquee relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
    >
      <div className="marquee-track flex w-max gap-12">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-mono text-[0.95rem] text-muted transition-colors hover:text-accent">
            <span className="text-[0.6rem] text-accent">◆</span>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}
