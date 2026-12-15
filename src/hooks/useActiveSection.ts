import { useEffect, useState } from "react";

/** Renvoie l'id de la section qui occupe le milieu de l'écran. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onTop = () => scrollY < 200 && setActive(null);
    addEventListener("scroll", onTop, { passive: true });
    return () => {
      obs.disconnect();
      removeEventListener("scroll", onTop);
    };
  }, [ids]);

  return active;
}
