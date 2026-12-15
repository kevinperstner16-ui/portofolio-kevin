import { useEffect, useState } from "react";

/** Donne le sens du scroll ("up" / "down") et si on est en haut de la page. */
export function useScrollDirection(threshold = 8) {
  const [dir, setDir] = useState<"up" | "down">("up");
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    let last = scrollY;
    let ticking = false;
    const update = () => {
      const y = scrollY;
      setAtTop(y < 24);
      if (Math.abs(y - last) >= threshold) {
        setDir(y > last && y > 120 ? "down" : "up");
        last = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { dir, atTop };
}
