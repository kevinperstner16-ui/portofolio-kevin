import { motionValue } from "framer-motion";

/*
  Position de la souris partagée par tout le site, sous forme de MotionValue :
  un seul écouteur pour toute la page, et aucun re-rendu React quand elle bouge.
*/
const x = motionValue(-100);
const y = motionValue(-100);
let started = false;

export function useMousePosition() {
  if (!started && typeof window !== "undefined") {
    started = true;
    window.addEventListener(
      "pointermove",
      (e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      },
      { passive: true },
    );
  }
  return { x, y };
}
