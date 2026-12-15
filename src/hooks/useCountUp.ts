import { useEffect, useState } from "react";

/** Compte de 0 à `target` quand `start` passe à vrai (instantané si mouvement réduit). */
export function useCountUp(target: number, start: boolean, reduce: boolean, duration = 1600) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reduce) return setN(target);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, reduce, duration]);

  return n;
}
